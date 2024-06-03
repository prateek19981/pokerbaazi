import { ITouney } from '../../constants'

export interface TourneyListItemProps {
  tourney: ITouney
  onPress: (tourney: ITouney) => void
  style?: any
}
