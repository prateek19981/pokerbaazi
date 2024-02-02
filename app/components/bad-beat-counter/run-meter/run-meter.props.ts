export enum RunMeterType {
  Circular
}
export interface RunMeterProps {
  runMeterValue: number
  type: RunMeterType
  width?: number
  animationDuration?: number
  delay?: number
}
