import { GestureResponderEvent } from 'react-native'
import { TourneyType } from '@constants'

export interface SngListCompactItemProps {
  tourney: TourneyType
  onPress?: (tourney: TourneyType) => void
  onViewTapped?: (e: GestureResponderEvent) => boolean
  isMyTourney?: boolean
}
