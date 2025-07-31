import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../models/home-tourney-v2'
import { TOURNEY_REQUESTS } from '../../../models/home-tourney-v2/tourney-details'

export interface TabScreenProps {
  tourney: TourneyType
  openTableWithRoomId: (roomId?: string) => void
  openTableWithUserId: (userId: number) => Promise<void>
  tourneyDetails: TTourneyDetailsV2Type
  onScrollListener: (e: NativeSyntheticEvent<NativeScrollEvent>) => void
  getTourneyDetails: (requests?: TOURNEY_REQUESTS[], forceFetch?: boolean) => Promise<void>
  showBubbleProtectionModal: () => void
  showBlindsRollbackModal: () => void
  showFTBreakModal: () => void
  showBubbleRefundModal: () => void
}
