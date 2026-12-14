import type { Kind } from '../lib/bank'
export const models: [string, number, number, Kind[]][] = [
  ['Panorama general', 24, 35, ['mc', 'vf']],
  ['Conceptos en acción', 16, 40, ['mc', 'case']],
  ['Fundamentar y corregir', 16, 50, ['error', 'essay']],
  ['Conexiones entre autores', 16, 45, ['relation', 'mc']],
  ['Mesa oral', 8, 20, ['oral', 'relation']],
  ['Lectura crítica', 24, 50, ['vf', 'error', 'mc']],
  ['Análisis de situaciones', 8, 40, ['case', 'essay']],
  ['Vocabulario y comprensión', 32, 40, ['mc', 'vf', 'essay']],
  ['Integrador intensivo', 40, 75, ['mc', 'vf', 'relation', 'case']],
  ['Ensayo final', 24, 60, ['mc', 'vf', 'essay', 'case', 'relation', 'error']],
]
