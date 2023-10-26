import { TourneyType } from '@constants'

export interface TourneyListItemProps {
  tourney: TourneyType
  onPress?: (tourney: TourneyType) => void
  style?: any
}
