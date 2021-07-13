import { GestureResponderEvent } from 'react-native'
import { TourneyType } from '@constants'

export interface SngListItemProps {
  tourney: TourneyType

  onPress?: (tourney: TourneyType) => void
  onViewTapped?: (e: GestureResponderEvent) => boolean
}
