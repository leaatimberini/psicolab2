export type Row = [
  module: number,
  page: number,
  term: string,
  easy: string,
  theory: string,
  example: string,
  application: string,
  error: string,
  question: string,
  link: string,
]
export type Source = { module: number; title: string; url: string; note: string }
