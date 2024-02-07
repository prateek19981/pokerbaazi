import { BadBeatSummaryData, InfoIconCustomData } from '@screens'

export interface BadBeatCounterGameProps {
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
  onInfoIconPress: (field: string, isCustomText?: boolean, customData?: InfoIconCustomData) => void
}
