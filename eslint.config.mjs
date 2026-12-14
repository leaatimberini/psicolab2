import next from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'
const rules = [
  ...next,
  ...typescript,
  {
    ignores: [
      '.next/**',
      'tmp/**',
      'test-results/**',
      'public/**',
      'playwright-report/**',
      'next-env.d.ts',
    ],
  },
  { rules: { 'react-hooks/set-state-in-effect': 'off', 'react-hooks/purity': 'off' } },
]
export default rules
