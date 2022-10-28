import { TourneyType } from '@constants'

export interface TourneyListItemNewProps {
  tourney: TourneyType
  onPress?: (tourney: TourneyType) => void
}
