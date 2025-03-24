import { TourneyDetailsTabName } from '@constants'

export interface HomeTourneyDetailsWrapperProps {
  route: {
    params: {
      tourney: TourneyType
      initialTabName?: TourneyDetailsTabName
      goBackRoute: string
      goBackRouteParams: ObjectType
    }
  }
}
