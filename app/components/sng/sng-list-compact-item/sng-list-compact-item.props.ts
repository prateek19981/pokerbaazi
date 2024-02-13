import { GestureResponderEvent } from 'react-native'

export interface SngListCompactItemProps {
  tourney: TourneyType
  onPress?: (tourney: TourneyType) => void
  onViewTapped?: (e: GestureResponderEvent) => boolean
  isMyTourney?: boolean
}
