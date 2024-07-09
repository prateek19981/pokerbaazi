import { translate } from "@translate"
import { Lotties, SVGS } from '@assets'

export enum WithdrawType {
    EMPTY = 'EMPTY',
    INITIAL = 'INITIAL',
    INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL = 'INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL',
    INSUFFICIENT = 'INSUFFICIENT',
    EXCEED = 'EXCEED',
    UPI_LIMIT_EXCEED = 'UPI_LIMIT_EXCEED',
    INSTANT_WITHDRAW_LIMIT_EXHAUST = 'INSTANT_WITHDRAW_LIMIT_EXHAUST',
    NO_ERROR = 'NO_ERROR'
}

export const WithdrawConfig = {
  [WithdrawType.EMPTY]: {
    type: WithdrawType.EMPTY,
    note: '',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INITIAL]: {
    type: WithdrawType.INITIAL,
    note: 'Instant withdrawals up to ₹__AMOUNT__.',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL]: {
    type: WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL,
    note: '',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INSUFFICIENT]: {
    type: WithdrawType.INSUFFICIENT,
    note: '',
    error: translate('accountApi.postWithdrawAmountInsufficientAmount'),
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.EXCEED]: {
    type: WithdrawType.EXCEED,
    note: '',
    error: translate('accountApi.postWithdrawAmountInsufficient'),
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.UPI_LIMIT_EXCEED]: {
    type: WithdrawType.UPI_LIMIT_EXCEED,
    note: 'UPI limit is ₹__AMOUNT__ per transaction. Please enter a lesser amount or select another payment method.',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST]: {
    type: WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST,
    note: 'For amounts above ₹__AMOUNT__, the transaction will be processed by the end of next calendar day.',
    error: '',
    instantWithdraw: false,
    normalWithdraw: true
  },
  [WithdrawType.NO_ERROR]: {
    type: WithdrawType.NO_ERROR,
    note: 'Instant withdrawals up to ₹__AMOUNT__.',
    error: '',
    instantWithdraw: true,
    normalWithdraw: true
  },
}

export enum WithdrawPaymentStatus {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed',
  PROCESSING = 'processing',
  WITHDRAW_PLACED = 'withdraw_placed',
  REJECTED = 'rejected'
}

export const WITHDRAW_TIMEOUT = (10 + 1) * 1000 // 11 second
export const WITHDRAW_STATUS_POLLING_INTERVAL = 2 * 1000 // 2 second

export const WITHDRAW_FINAL_TIMEOUT = ((1 * 60) + 1) * 1000 // 1 minutes 1 second
export const WITHDRAW_STATUS_FINAL_POLLING_INTERVAL = 5 * 1000 // 5 second

export const getBankIcon = (value) => {
  switch (value) {
    case 'AIRP':
      return SVGS.AirtelPaymentsIcon
    case 'ANDB':
      return SVGS.AndhraIcon
    case 'UTIB':
      return SVGS.AxisBankIcon
    case 'BDBL':
      return SVGS.BandhanBankIcon
    case 'BARB':
      return SVGS.BankOfBarodaIcon
    case 'MAHB':
      return SVGS.BankOfMaharashtraIcon
    case 'CNRB':
      return SVGS.CanaraIcon
    case 'CBIN':
      return SVGS.CbiIcon
    case 'DBSS':
      return SVGS.DbsIcon
    case 'DLXB':
      return SVGS.DhanlakshmiIcon
    case 'FDRL':
      return SVGS.FederalIcon
    case 'HDFC':
      return SVGS.HdfcIcon
    case 'HSBC':
      return SVGS.HsbcIcon
    case 'ICIC':
      return SVGS.IciciIcon
    case 'IBKL':
      return SVGS.IdbiIcon
    case 'IDFB':
      return SVGS.IdfcIcon
    case 'IDIB':
      return SVGS.IndianBankIcon
    case 'IOBA':
      return SVGS.IndianOverseasBankIcon
    case 'INDB':
      return SVGS.IndusindIcon
    case 'JAKA':
      return SVGS.JammuAndKashmirBankIcon
    case 'JIOP':
      return SVGS.JioPaymentBankIcon
    case 'KARB':
      return SVGS.KarnatakaIcon
    case 'KVBL':
      return SVGS.KbvIcon
    case 'KKBK':
      return SVGS.KotakMahindraBankIcon
    case 'LAVB':
      return SVGS.LakshmiVilasBankIcon
    case 'PYTM':
      return SVGS.PaytmBankIcon
    case 'PSIB':
      return SVGS.PsbBankIcon
    case 'PUNB':
      return SVGS.PnbBankIcon
    case 'RATN':
      return SVGS.RblBankIcon
    case 'SBIN':
      return SVGS.SbiIcon
    case 'SIBL':
      return SVGS.SouthIndiaBankIcon
    case 'SCBL':
      return SVGS.ScblIcon
    case 'UCBA':
      return SVGS.UcoBankIcon
    case 'UJVN':
      return SVGS.UsfbIcon
    case 'UBIN':
      return SVGS.UnionBankIcon
    default:
      return SVGS.BankIcon
  }
}

type WithdrawStatusType = {
  type: WithdrawPaymentStatus
  title: string
  desc: string
  lottieSource: any
  ImageSource: any
}

export type WithdrawStatusConfigType = {
  [key: string]: WithdrawStatusType
}
export const WithdrawStatusConfig: WithdrawStatusConfigType = {
  [WithdrawPaymentStatus.PENDING]: {
    type: WithdrawPaymentStatus.PENDING,
    title: 'Taking longer than usual',
    desc: 'Please allow us some time as your bank server is not responding.\n\nIf the amount does not get credited to your bank account in 10 minutes, we will return the withdrawal fee to your PokerBaazi wallet.',
    lottieSource: Lotties.CashierWithdrawTxInProgress,
    ImageSource: '',
  },
  [WithdrawPaymentStatus.SUCCESS]: {
    type: WithdrawPaymentStatus.SUCCESS,
    title: 'Withdrawal Successful',
    desc: '',
    lottieSource: Lotties.CashierWithdrawTxSuccess,
    ImageSource: '',
  },
  [WithdrawPaymentStatus.FAILED]: {
    type: WithdrawPaymentStatus.FAILED,
    title: 'Withdrawal Failed',
    desc: '"Sorry, the transaction failed as your bank server is not responding. Please retry after sometime or try withdrawing to a different bank account by clicking on "Edit Bank Details" given below."',
    lottieSource: '',
    ImageSource: SVGS.FailedIcon,
  },
  [WithdrawPaymentStatus.PROCESSING]: {
    type: WithdrawPaymentStatus.PROCESSING,
    title: 'Processing your withdrawal',
    desc: 'This usually takes less than 10 seconds',
    lottieSource: Lotties.CashierWithdrawTxInProgress,
    ImageSource: '',
  },
  [WithdrawPaymentStatus.WITHDRAW_PLACED]: {
    type: WithdrawPaymentStatus.WITHDRAW_PLACED,
    title: 'Withdrawal Request Placed Successfully',
    desc: "",
    lottieSource: Lotties.CashierWithdrawTxSuccess,
    ImageSource: '',
  },
}
