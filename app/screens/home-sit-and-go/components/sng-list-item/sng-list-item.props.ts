import { GestureResponderEvent } from 'react-native'

export interface SngListItemProps {
  tourney: TourneyType

  onPress?: (tourney: TourneyType) => void
  onViewTapped?: (e: GestureResponderEvent) => boolean
}
