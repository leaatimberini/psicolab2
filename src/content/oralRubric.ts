type Criterion = {
  idea: string
  match: RegExp[]
  tip: string
}
export type OralRubric = {
  criteria: [Criterion, Criterion, Criterion]
  conflicts: RegExp[]
}
