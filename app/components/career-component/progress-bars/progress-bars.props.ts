export interface CircleProgressProps {
  VPIPProgressColor: string
  PFRProgressColor: string
  vpip: any
  pfr: any
  children?: any
}

export interface InfoIconTextWrapperProps {
  text: any
  textStyle: any
  onPress: any
  infoIconColor: string
  align?: string
  infoIconSize: number
}

export interface CircleProgressLabelValueProps {
  onPress: any
  value: number
  label: string
  infoIconColor: string
  color: string
}

export interface StackedProgressProps {
  inactiveProgressColor: string
  WTSDProgressColor: string
  WSDProgressColor: string
  WTSDProgress: number
  WSDProgress: number
}

export interface HorizontalProgressProps {
  inactiveProgressColor: string
  progressColor: string
  progress: number
  style: any
}

export interface CareerProgressBarProps {
  progress?: number
  barWidth?: number
  containerStyle?: any
}
