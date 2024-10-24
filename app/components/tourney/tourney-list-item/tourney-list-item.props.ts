import { ViewStyle } from 'react-native'
import { TourneyDetailsTabName } from '../../../navigation/home-tourney-details-navigator'

export interface TourneyListItemProps {
  tourney: TourneyType
  onPress: (tourney: TourneyType, initialTabName?: TourneyDetailsTabName) => void
  style?: ViewStyle
  isNewListing: boolean
}
