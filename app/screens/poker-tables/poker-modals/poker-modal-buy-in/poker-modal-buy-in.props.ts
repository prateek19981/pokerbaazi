import { PokerTableType } from '@models'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { ImageType } from '@assets'

export interface PokerModalBuyInComponentProps {
  resetTimer: () => void
  unReserveSeat: () => Promise<void>
  joinGame: (arg1, arg2) => Promise<void>
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number
  listType: string
  onModalHide: () => void
  roomId: number | string
  isPracticeGame: boolean | null
  newGameEngine?: boolean
  isDefaultBuyInEnabled?: boolean
  isWaitingListModal: boolean
  onJoinWaitList: (arg) => void
  onBuyinPreferencesClick: () => void
}

export interface PokerModalBuyInProps {
  table: PokerTableType
  sharedComponents: SharedComponentsRef
}

export enum MODAL_STATUS {
  INSUFFICIENT_BALANCE = 'INSUFFICIENT_BALANCE',
  SEAT_RESERVED = 'SEAT_RESERVED',
  SOMETHING_WENT_WRONG = 'SOMETHING_WENT_WRONG',
  BUY_IN_MODAL_SHOW = 'BUY_IN_MODAL_SHOW'
}

export interface BuyInMainButtonComponentProps {
  modalStatus: MODAL_STATUS
  isWaitingModal: boolean
  gameId: number | null
  listType: string | null
  gameBigBlind: number | null
  isPracticeGame: boolean | null
  hideBuyInButton: boolean
  onPressAddCash: (...args) => void
  onPressBuyIn: (...args) => Promise<void>
  hide: (...args) => void
  disabled?: boolean
}

export enum BUY_IN_MESSAGE_CODE {
  SOMETHING_WENT_WRONG = 500,
  INSUFFICIENT_BALANCE = 101,
  SEAT_RESERVED = 102,
  TABLE_LIMIT_EXCEEDED = 103,
  INSUFFICIENT_BALANCE_NGE = 5008
}

export interface ModalState {
  countDownText: string
  inputText: string
  reserveSeatMessage: string
  minBuyInText: string
  midBuyInText: string
  maxBuyInText: string
  promoBalanceText: string
  promoBalanceTextError: string
  balanceText: string
  balanceTextError: string
}

export enum TEXT_ACTIONS {
  COUNTDOWN_TEXT = 'COUNTDOWN_TEXT',
  INPUT_TEXT = 'INPUT_TEXT',
  RESERVE_SEAT_MESSAGE = 'RESERVE_SEAT_MESSAGE',
  MIN_BUYIN_TEXT = 'MIN_BUYIN_TEXT',
  MID_BUYIN_TEXT = 'MID_BUYIN_TEXT',
  MAX_BUYIN_TEXT = 'MAX_BUYIN_TEXT',
  PROMO_BALANCE = 'PROMO_BALANCE',
  BALANCE = 'BALANCE'
}

export type ModalAction =
  | { type: TEXT_ACTIONS.COUNTDOWN_TEXT; payload: { countDownText: string } }
  | { type: TEXT_ACTIONS.INPUT_TEXT; payload: { inputText: string } }
  | { type: TEXT_ACTIONS.RESERVE_SEAT_MESSAGE; payload: { reserveSeatMessage: string } }
  | { type: TEXT_ACTIONS.MIN_BUYIN_TEXT; payload: { minBuyInText: string } }
  | { type: TEXT_ACTIONS.MID_BUYIN_TEXT; payload: { midBuyInText: string } }
  | { type: TEXT_ACTIONS.MAX_BUYIN_TEXT; payload: { maxBuyInText: string } }
  | { type: TEXT_ACTIONS.PROMO_BALANCE; payload: { promoBalanceText: string; promoBalanceTextError: string } }
  | { type: TEXT_ACTIONS.BALANCE; payload: { balanceText: string; balanceTextError: string } }

export interface BuyInModalErrorComponentProps {
  modalStatus: MODAL_STATUS
  balanceText: string
}

export const ErrorComponentConfig = {
  [MODAL_STATUS.INSUFFICIENT_BALANCE]: {
    errorType: 'modal_error_insufficient_fund',
    errorTitle: 'Insufficient Funds!',
    errorSubTitle: 'Current Balance : __USER_BALANCE__'
  },
  [MODAL_STATUS.SEAT_RESERVED]: {
    errorType: 'modal_error_already_seated',
    errorTitle: 'Player is already seated',
    errorSubTitle: 'Try again on a different seat or a new table'
  },
  [MODAL_STATUS.SOMETHING_WENT_WRONG]: {
    errorType: 'modal_error_something_went_wrong',
    errorTitle: 'Something went wrong!',
    errorSubTitle: 'Try again after sometime'
  }
}

export interface ErrorComponentConfigInterface {
  errorType: ImageType
  errorTitle: string
  errorSubTitle: string
}

export interface PokerModalBuyInData {
  gameBigBlind: number | null
  gameSmallBlind: number | null
  gameId: number | null
  reservedSeatId: number | null
  listType: string | null
  isPracticeGame: boolean | null
  isWaitingListModal?: boolean
  onJoinWaitList?: (arg: any) => void
}
