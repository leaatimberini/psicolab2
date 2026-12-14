import { readFileSync, statSync } from 'node:fs'
import { spawn, execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { renderToStaticMarkup } from 'react-dom/server'
import sharp from 'sharp'
import ScenesA from '../../src/media/ScenesA'
import ScenesB from '../../src/media/ScenesB'
import timing from '../../src/content/timing.json'

const fps = 15
const ffmpeg = readFileSync('tmp/media/ffmpeg.txt', 'utf-8').trim()
const colors = [
  '#dedaff',
  '#d4e9ff',
  '#beefec',
  '#f4d8fc',
  '#ffdfc8',
  '#d8dafa',
  '#d4ecff',
  '#e6d9ff',
]
function scene(id: number, step: number, t: number) {
  const Drawing = id < 5 ? ScenesA : ScenesB
  const color = colors[id - 1]
  const svg = renderToStaticMarkup(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="960"
      height="640"
      viewBox="0 0 600 400"
      fontFamily="Arial,sans-serif"
    >
      <defs>
        <linearGradient id="paper" x1="0%" y1="0%" x2="70%" y2="105%">
          <stop stopColor="#fcfbff" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#786bb6" opacity=".14" />
        </pattern>
      </defs>
      <rect width="600" height="400" fill="url(#paper)" />
      <rect width="600" height="400" fill="url(#dots)" />
      <Drawing id={id} step={step} t={t} />
    </svg>,
  )
  return sharp(Buffer.from(svg))
}

async function render(id: number) {
  const key = 'm' + id
  const path = 'public/media/' + key
  const voice = 'tmp/media/' + key + '.wav'
  const frames = timing[id - 1].map((n) => Math.round(n * fps))
  for (let step = 0; step < 5; step++) {
    await scene(id, step, 0.84)
      .resize(780)
      .webp({ quality: 88 })
      .toFile(path + '-' + step + '.webp')
  }
  if (process.argv.includes('--stills')) return
  execFileSync(ffmpeg, ['-loglevel', 'error', '-y', '-i', voice, '-b:a', '56k', path + '.mp3'])
  const video = spawn(
    ffmpeg,
    [
      '-loglevel',
      'error',
      '-y',
      '-f',
      'rawvideo',
      '-pixel_format',
      'rgb24',
      '-video_size',
      '960x640',
      '-framerate',
      String(fps),
      '-i',
      'pipe:0',
      '-i',
      voice,
      '-c:v',
      'libx264',
      '-threads',
      '3',
      '-pix_fmt',
      'yuv420p',
      '-g',
      String(fps * 2),
      '-crf',
      '20',
      '-preset',
      'fast',
      '-movflags',
      '+faststart',
      '-c:a',
      'aac',
      '-b:a',
      '72k',
      path + '.mp4',
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] },
  )
  const exit = once(video, 'close')
  try {
    for (let step = 0; step < 5; step++) {
      const n = frames[step + 1] - frames[step]
      for (let i = 0; i < n; i += 4) {
        const batch = Array.from({ length: Math.min(4, n - i) }, (_, j) =>
          scene(id, step, (i + j) / (n - 1))
            .removeAlpha()
            .raw()
            .toBuffer(),
        )
        for (const frame of await Promise.all(batch)) {
          if (!video.stdin.write(frame)) await once(video.stdin, 'drain')
        }
      }
    }
  } finally {
    video.stdin.end()
  }
  const [code] = await exit
  if (code !== 0) throw new Error('FFmpeg ' + String(code))
  console.log(key, frames[5], 'cuadros', Math.round(statSync(path + '.mp4').size / 1024), 'kB')
}
async function main() {
  const selection = process.argv.slice(2).map(Number).filter(Boolean)
  for (const id of selection.length ? selection : [1, 2, 3, 4, 5, 6, 7, 8]) await render(id)
}
main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
