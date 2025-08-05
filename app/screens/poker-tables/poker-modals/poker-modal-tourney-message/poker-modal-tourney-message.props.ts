import { CustomImageSource, CustomLottieSource } from '@components'
import { TourneyMessageInterface } from '@baazi-games/connector-services'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'

export interface TourneyMessageDataInterface {
  messageId: number
  isVisible: boolean
  title: string
  message: string
  subMessage?: string
  showLoader: boolean
  headerImageSource?: CustomImageSource | null | undefined
  messageImageSource?: CustomImageSource | null | undefined
  heroLottieSource?: CustomLottieSource | null | undefined
  onTitlePress: FunctionType | undefined
  hideMessage: boolean
  time: number
  countDown: number
}

export interface PokerModalTourneyMessageRef {
  show: (data: TourneyMessageInterface) => Promise<void>
  hide: (forceHide?: boolean, excludeMessageIds?: number[]) => void
  hideBubble: () => void
  hideRebuy: () => void
}

export interface PokerModalTourneyMessageProps {
  table: PokerTableViewNew
}

export const InitialMessageData: TourneyMessageDataInterface = {
  messageId: 0,
  title: '',
  message: '',
  subMessage: '',
  showLoader: false,
  isVisible: false,
  headerImageSource: null,
  messageImageSource: null,
  onTitlePress: undefined,
  hideMessage: true,
  time: 0,
  countDown: 0
}
