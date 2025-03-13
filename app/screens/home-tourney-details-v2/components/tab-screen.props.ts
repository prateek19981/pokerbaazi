import { TTourneyDetailsV2Type } from '../../../models/home-tourney-v2'

export interface TabScreenProps {
  tourney: TourneyType
  openTableWithRoomId: (roomId?: string) => void
  openTableWithUserId: (userId: number) => Promise<void>
  tourneyDetails: TTourneyDetailsV2Type
  showMainSatelliteNudge?: boolean
}
