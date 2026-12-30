export interface ChartAction {
  name: string
  handler: (chart: unknown) => void
}
