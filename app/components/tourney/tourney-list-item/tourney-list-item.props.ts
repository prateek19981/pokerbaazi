import { ViewStyle } from 'react-native'

export interface TourneyListItemProps {
  tourney: TourneyType
  onPress: (tourney: TourneyType) => void
  style?: ViewStyle
  isNewListing: boolean
}
