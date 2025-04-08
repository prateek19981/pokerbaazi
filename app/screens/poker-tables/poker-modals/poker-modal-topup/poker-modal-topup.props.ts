import { ImageType } from '@assets'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalTopupProps {
  componentsRef: SharedComponentsRef
}

export interface PokerModalTopUpComponentProps {
  overrideTopUp: () => void
  onTopUpPress: (arg) => void
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number
  isPracticeGame: boolean
  onBuyinPreferencesClick: () => void
}

export enum ERROR_CODE {
  SUCCESS = 0,
  INSUFFICIENT_BALANCE = 5008,
  MAXIMUM_BALANCE = 5013,
  OVERRIDE = 5014,
  NO_BALANCE = 104,
  NOT_AVAILABLE = 5015
}

export interface TopupDataRef {
  minBuyIn: number
  maxBuyIn: number
  isTopUpAllowed: boolean
  sliderContent: string
  override: boolean
  errorCode: ERROR_CODE
}

export enum STATUS_CODE {
  LOADING = 'LOADING',
  ACTION_MODAL_SHOW = 'ACTION_MODAL_SHOW',
  PLAYER_NOT_SEATED = 'PLAYER_NOT_SEATED',
  MAXIMUM_BALANCE = 'MAXIMUM_BALANCE',
  INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',
  TOPUP_OVERRIDE = 'TOPUP_OVERRIDE',
  SOMETHING_WENT_WRONG = 'SOMETHING_WENT_WRONG'
}

export const ErrorComponentConfig = {
  [STATUS_CODE.INSUFFICIENT_FUNDS]: {
    errorType: 'modal_error_insufficient_fund',
    errorTitle: 'Insufficient Funds!',
    errorSubTitle: 'Current Balance : __USER_BALANCE__'
  },
  [STATUS_CODE.MAXIMUM_BALANCE]: {
    errorType: 'modal_error_maximum_balance',
    errorTitle: 'Top-up can not be used',
    errorSubTitle: 'As your total chips on the table equals or exceeds the maximum buy-in limit'
  },
  [STATUS_CODE.TOPUP_OVERRIDE]: {
    errorType: 'modal_error_override_topup',
    errorTitle: 'Cancel previous top-up request?',
    errorSubTitle: 'Your previous top-up request will be cancelled'
  },
  [STATUS_CODE.SOMETHING_WENT_WRONG]: {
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

export interface TopUpModalErrorComponentProps {
  statusCode: STATUS_CODE
  balance: string
}

export interface TopUpOverrideButtonComponentProps {
  closeModal: FunctionType
  overrideTopUp: FunctionType
}

export interface MainButtonComponentProps {
  statusCode: STATUS_CODE
  closeModal: FunctionType
  overrideTopUp: FunctionType
  goToAddCash: FunctionType
  isPracticeGame: boolean
  onTopUpButtonPress: FunctionType
}
