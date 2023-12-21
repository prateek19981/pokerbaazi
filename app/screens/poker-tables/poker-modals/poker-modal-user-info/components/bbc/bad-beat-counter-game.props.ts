import { BadBeatSummaryData } from '@screens'

export interface BadBeatCounterGameProps {
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
  onInfoIconPress: FunctionType
}
