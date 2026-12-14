// El motor y el modelo español se solicitan al tocar «Transcribir».
// El worker recibe PCM mono a 16 kHz y responde por cada bloque procesado.
const rate = 16000
const block = rate * 2

export async function transcribe(
  audio: Blob,
  signal: AbortSignal,
  progress: (percent: number) => void,
): Promise<string> {
  const context = new OfflineAudioContext(1, 1, rate)
  const decoded = await context.decodeAudioData(await audio.arrayBuffer())
  signal.throwIfAborted()
  const samples = decoded.getChannelData(0)
  if (!samples.length) return ''
  return new Promise<string>((resolve, reject) => {
    const worker = new Worker('/voz/vosk-0.0.8.js')
    const recognizerId = 'respuesta'
    let pos = 0
    let final = false
    const text: string[] = []
    const timer = setTimeout(() => finish(new Error('timeout')), 180000)
    function cancel() {
      finish(new DOMException('Cancelado', 'AbortError'))
    }
    function finish(error?: Error) {
      signal.removeEventListener('abort', cancel)
      clearTimeout(timer)
      worker.terminate()
      if (error) reject(error)
      else resolve(text.join('. '))
    }
    function send() {
      if (pos >= samples.length) {
        final = true
        worker.postMessage({ action: 'retrieveFinalResult', recognizerId })
        return
      }
      const data = samples.slice(pos, pos + block)
      pos += data.length
      for (let i = 0; i < data.length; i++) data[i] *= 32768
      worker.postMessage({ action: 'audioChunk', recognizerId, sampleRate: rate, data }, [
        data.buffer,
      ])
    }
    signal.addEventListener('abort', cancel, { once: true })
    worker.onerror = () => finish(new Error('worker'))
    worker.onmessageerror = () => finish(new Error('message'))
    worker.onmessage = ({ data }) => {
      // El alta del reconocedor puede responder sin contenido.
      if (!data) return
      if (data.event === 'error' || (data.event === 'load' && !data.result)) {
        finish(new Error('model'))
      } else if (data.event === 'load') {
        progress(0)
        worker.postMessage({ action: 'create', recognizerId, sampleRate: rate })
        send()
      } else if (data.event === 'result' || data.event === 'partialresult') {
        const sentence = data.result?.text?.trim()
        if (sentence) text.push(sentence.charAt(0).toUpperCase() + sentence.slice(1))
        if (final) {
          finish()
          return
        }
        progress(Math.floor((100 * pos) / samples.length))
        send()
      }
    }
    worker.postMessage({ action: 'set', key: 'logLevel', value: -1 })
    worker.postMessage({ action: 'load', modelUrl: '/voz/es-0.42.tar.gz' })
  })
}
