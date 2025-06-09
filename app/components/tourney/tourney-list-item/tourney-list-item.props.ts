import { TourneyDetailsTabName } from '@constants'
import { ViewStyle } from 'react-native'

export interface TourneyListItemProps {
  tourney: TourneyType
  onPress: (tourney: TourneyType, initialTabName?: TourneyDetailsTabName) => void
  style?: ViewStyle
  isNewListing: boolean
  isHorizontalListItem?: boolean
  dimmed?: boolean
}
