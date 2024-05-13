import {
  CardView,
  CashierTransactionGameplayListItem,
  CashierTransactionListItem,
  CustomImageBackground,
  CustomLinearGradient,
  CustomLottieView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  DepositBreakupGst,
  GameplayListItemHeader,
  Icon,
  StatusStepper,
} from '@components'
import { useTheme } from '@theme'
import React, { Fragment, useEffect, useRef, useState } from 'react'
import moment from 'moment'

import { makeStyles } from './transaction-details.styles'
import { TransactionId } from '../transaction-id'

import DownloadIcon from '../../assets/download-icon.svg'
import RepeatIcon from '../../assets/repeat-icon.svg'
import {
  DATE_FORMAT,
  addCommasToNumber,
  fixedToDecimal,
  getDateDiffInMilliseconds,
  getFormattedDate,
  trackEventCleverTap,
  TRACK_EVENTS,
  images,
  TIME_HANDS,
  addWithDate,
  convertNumberToCommasKLC,
} from '@utils'
import {
  DEPOSIT_FETCH_TIMEOUT,
  DIALOG_STATE,
  PRIZE_TYPES,
  PaymentStatus,
  TOURNAMENT_BUY_IN_KEYS,
  TransactionStatus,
  TransactionSubType,
  TransactionType,
  TransactionsConfig,
  WITHDRAW_FETCH_TIMEOUT,
  WithdrawalType,
  getTransactionDetailIconType,
  isTdsDeducted,
  isTransactionFailed,
  isTransactionInProgress,
  isTransactionSuccess,
  shouldFetchTransactionStatus,
} from '@constants'
import { TransactionIconConfig } from '../../../cashier-transactions-v2/components/transaction-list-item-v2/transaction-list-item-v2'
import { DepositCodeDetails } from '../../../cashier-payment-status/cashier-payment-status'

import TicketIcon from '../../assets/ticket-icon.svg'
import CoinsIcon from '../../assets/coins.svg'
import MoneyIcon from '../../assets/money.svg'
import PlayersIcon from '../../assets/ic-player.svg'
import RankIcon from '../../assets/rank.svg'
import TrophyIcon from '../../assets/trophy.svg'
import FirstRankIcon from '../../assets/first-rank.svg'
import SecondRankIcon from '../../assets/second-rank.svg'
import ThirdRankIcon from '../../assets/third-rank.svg'
import { ActivityIndicator } from 'react-native'
import { TransactionStatusBreakup } from '../../../cashier-transactions-v2/components/transaction-status-breakup/transaction-status-breakup'
import Clipboard from '@react-native-community/clipboard'
import CopyIcon from '../../components/transaction-id/assets/copy-icon.svg'
import { Lotties } from '@assets'
import { useStores } from '@models'
import { AutoTdsDeductionBreakup } from '../../../tax-ledger-reset/components/auto-tds-deduction-breakup/auto-tds-deduction-breakup'
import DeductionModalSummary from '../../../nudge-modal/deduction-modal'
import { OfcRewardDetails } from '../ofc-reward-details/ofc-reward-details'
const Mode = {
  instant: "instant",
  normal: "normal"
}

const TourneyDetails = ({ data, transType, isReward, statusConfig }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    tournamentRank,
    tournamentTotalEntries,
    tournamentTotalBuyIn,
    tournamentTotalBuyInCount,
    tournamentTicketSource,
    tournament,
    amount,
    prizePool,
    tournamentUserRank,
  } = data
  const isTourneyWin = transType === 'win' || transType === TransactionType.TOURNEY_WIN_REFUND
  const isTournamentBuyIn = TOURNAMENT_BUY_IN_KEYS.find((value) => transType === value) !== undefined // transType === 'buy_in' || transType === 'rebuy_in'

  const date = Date.now()
  const gradient = isDark ? [colors.palette.grey81, colors.palette.grey81] : [colors.palette.lighterGrey, colors.palette.offWhite]

  const renderTournamentRankBadge = (rank) => {
    if (rank > 3 || rank < 1) return null
    return (
      <CustomView style={styles.TournamentRankBadge}>
        {rank === 1 ? <FirstRankIcon /> : rank === 2 ? <SecondRankIcon /> : <ThirdRankIcon />}
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.TourneyDetailsContainer}>
      {(!!tournamentTotalBuyIn || isTournamentBuyIn || (tournamentTicketSource !== 'BuyIn' && isTourneyWin)) && (
        <CustomView style={styles.BuyInDetailsContainer}>
          {tournamentTicketSource !== 'BuyIn' && isTourneyWin && (
            <>
              <CustomView style={styles.TourneyTickets}>
                <TicketIcon />
                <CustomView style={styles.TourneyTicketDetails}>
                  <CustomText style={styles.TourneyTicketSubHeading}>{'Registered with ticket'}</CustomText>
                  <CustomText style={styles.TourneyDetailsHeading}>
                    {'Ticket source: '}
                    <CustomText style={styles.TourneyTicketSourceValue}>{tournamentTicketSource}</CustomText>
                  </CustomText>
                </CustomView>
              </CustomView>
              {!!tournamentTotalBuyIn && (
                <CustomText ellipsizeMode="clip" numberOfLines={1} style={[styles.TourneySeparator, styles.MarginTop]}>
                  ------------------------------------------------------------------------------------------------------------------------------
                </CustomText>
              )}
            </>
          )}
          {(!!tournamentTotalBuyIn || isTournamentBuyIn) && (
            <CustomView style={[styles.TourneyBuyIn, styles.MarginTop]}>
              <CoinsIcon />
              <CustomView style={styles.BuyInDetails}>
                <CustomText style={styles.TourneyDetailsValue}>
                  {'₹'}
                  {isTournamentBuyIn ? amount : tournamentTotalBuyIn}
                </CustomText>
                <CustomText style={styles.TourneyDetailsHeading}>
                  {isTournamentBuyIn && statusConfig.dropDownList?.length > 0
                    ? statusConfig.dropDownList[0].label
                    : `${tournamentTicketSource !== 'BuyIn' ? 'Re-entries/Re-buy' : 'My Buy-In'} ${
                        tournamentTotalBuyInCount > 1 ? ' (x' + tournamentTotalBuyInCount + ')' : ''
                      }`}
                </CustomText>
              </CustomView>
            </CustomView>
          )}
        </CustomView>
      )}
      {!isTournamentBuyIn && (
        <CustomView style={styles.MyWinningsContainer}>
          <MoneyIcon />
          <CustomView style={styles.MyWinningDetails}>
            <CustomText style={styles.TourneyDetailsValue}>
              {'₹'}
              {amount}
            </CustomText>
            <CustomText style={styles.TourneyDetailsHeading}>
              {isTourneyWin ? (isReward ? 'My Rewards' : 'My Winnings') : 'Refund Amount'}
            </CustomText>
          </CustomView>
        </CustomView>
      )}
      {!!tournamentTotalEntries && !!tournamentRank && !!prizePool && (
        <CustomView style={styles.TourneyItemsContainer}>
          <CustomView style={[styles.TourneyItems, styles.TotalEntries]}>
            <PlayersIcon style={styles.TourneyItemsIcon} />
            <CustomText style={styles.TourneyDetailsValue}>{tournamentTotalEntries}</CustomText>
            <CustomText style={styles.TourneyDetailsSubHeading}>{'Total Entries'}</CustomText>
          </CustomView>
          <CustomView style={styles.TourneyItemsGap} />
          <CustomView style={[styles.TourneyItems, styles.MyRank]}>
            <RankIcon style={styles.TourneyItemsIcon} />
            <CustomText style={styles.TourneyDetailsValue}>
              {'#'}
              {tournamentRank}
            </CustomText>
            <CustomText style={styles.TourneyDetailsSubHeading}>{'My Rank'}</CustomText>
            {renderTournamentRankBadge(Number(tournamentRank))}
            {tournamentRank > 0 && tournamentRank < 4 && (
              <CustomView style={styles.ConfettiLottieContainer}>
                <CustomLottieView source={Lotties.ConfettiLottie} style={styles.ConfettiLottie} autoPlay={true} loop={false} />
              </CustomView>
            )}
          </CustomView>
          <CustomView style={styles.TourneyItemsGap} />
          <CustomView style={[styles.TourneyItems, styles.PrizePool]}>
            <TrophyIcon style={styles.TourneyItemsIcon} />
            <CustomText style={styles.TourneyDetailsValue}>
              {'₹'}
              {convertNumberToCommasKLC(prizePool)}
            </CustomText>
            <CustomText style={styles.TourneyDetailsSubHeading}>{'Prize Pool'}</CustomText>
          </CustomView>
        </CustomView>
      )}
    </CustomView>
  )
}

const LeaderboardDetails = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { transactionDetails, isReward } = props || {}

  return (
    <CustomView style={styles.LeaderBoardDetailsContainer}>
      <CustomView style={styles.TourneyItemsContainer}>
        <CustomView style={[styles.TourneyItems, styles.PrizePool]}>
          <CoinsIcon style={styles.LBCoinsIcon} />
          <CustomText style={styles.TourneyDetailsValue}>{transactionDetails.myCoins}</CustomText>
          <CustomText style={styles.TourneyDetailsSubHeading}>{'My Coins'}</CustomText>
        </CustomView>
        <CustomView style={styles.TourneyItemsGap} />
        <CustomView style={[styles.TourneyItems, styles.MyRank]}>
          <RankIcon style={styles.TourneyItemsIcon} />
          <CustomText style={styles.TourneyDetailsValue}>#{transactionDetails.rank}</CustomText>
          <CustomText style={styles.TourneyDetailsSubHeading}>{'My Rank'}</CustomText>
        </CustomView>
        <CustomView style={styles.TourneyItemsGap} />
        <CustomView style={[styles.TourneyItems, styles.MyWinnings]}>
          <MoneyIcon style={styles.LBMoneyIcon} />
          <CustomText style={styles.TourneyDetailsValue}>₹{transactionDetails.amount}</CustomText>
          <CustomText style={styles.TourneyDetailsSubHeading}>{isReward ? 'My Rewards' : 'My Winnings'}</CustomText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.LBSubDetailsContainer}>
        <CustomView style={[styles.LBSubItems, styles.TotalEntries]}>
          <PlayersIcon />
          <CustomView style={styles.LBSubItemDetails}>
            <CustomText style={styles.TourneyDetailsValue}>{transactionDetails.totalPlayers}</CustomText>
            <CustomText style={styles.TourneyDetailsSubHeading}>{'Total Players'}</CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.TourneyItemsGap} />
        <CustomView style={[styles.LBSubItems, styles.PrizePool]}>
          <TrophyIcon />
          <CustomView style={styles.LBSubItemDetails}>
            <CustomText style={styles.TourneyDetailsValue}>₹{convertNumberToCommasKLC(transactionDetails.prizePool)}</CustomText>
            <CustomText style={styles.TourneyDetailsSubHeading}>{'Prize Pool'}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
    </CustomView>
  )
}
const screenId = 'CashierTransactionDetails'
const GameplayStackResetDetails = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const { transactions } = props
  const [displayTillIndex, setDisplayTillIndex] = useState(2)

  const GameplayStacksItem = (item, index) => {
    if (index > displayTillIndex) return null
    if (index === displayTillIndex) {
      return (
        <CustomView key={`${item.type} - ${index}`} style={styles.MoreButtonContainer}>
          <CustomTouchableOpacity
            style={styles.MoreButton}
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.GAME_TRANSACTION_MORE_CLICKED, rootStore?.AuthStore, {})
              setDisplayTillIndex(displayTillIndex + 20)
            }}
          >
            <CustomText style={styles.MoreText}>{'More'}</CustomText>
            <Icon name={'table-arrow-down'} color={colors.palette.blue67} />
          </CustomTouchableOpacity>
        </CustomView>
      )
    }
    return (
      <CustomView
        key={`${item.type} - ${index}`}
        style={[
          styles.StacksItemContainer,
          index < displayTillIndex - 1 && index !== transactions.length - 1 && styles.StacksItemSeparator,
        ]}
      >
        <CustomView style={styles.Flex1}>
          <CustomView style={styles.Heading}>
            <CustomText style={styles.HeadingText}>{item.action}</CustomText>
            <CustomText style={styles.AmountText}>
              {`${item.amount > 0 ? (item.type === 'buy_in' ? '-' : '+') : ''}₹`}
              {addCommasToNumber(item.amount)}
            </CustomText>
          </CustomView>
          <CustomView style={styles.AmountDetails}>
            <CustomText style={styles.TransactionTimeText}>{item.date_time ? getFormattedDate(item.date_time, DATE_FORMAT.MMM_DD_H_MM_A) : ''}</CustomText>
            <CustomText style={styles.ProcessingFeeText}>
              {'Closing Bal. ₹'}
              {addCommasToNumber(item.closing_balance)}
            </CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
    )
  }

  return (
    <CustomView>
      <CustomView style={styles.GameplayStacksResetContainer}>
        <CustomView style={styles.GameplayStacksResetHeading}>
          <CustomText style={styles.GameplayStacksResetHeadingText}>{`In-Game Transactions (${transactions?.length || 0})`}</CustomText>
        </CustomView>
        {transactions?.map(GameplayStacksItem)}
      </CustomView>
      <CustomView style={styles.GameplayTransactionsSeparator} />
    </CustomView>
  )
}

const WithdrawalBreakup = ({ transaction, status }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { withdrawLimits } = store.WithDrawStore
  const openDeductionInfo = async () => {
    if (!withdrawLimits.length) await store.WithDrawStore.getWithdrawLimits()

    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.DeductionsInfoHeader',
      style: styles.SupportMailText,
      renderCustomView: DeductionModalSummary,
    })
  }
  const taxBreakup = [
    {
      info: 'TDS Exempted Limit',
      value: transaction.tdsExemptionLimit,
    },
    {
      info: 'Taxable Amount',
      value: transaction.taxableAmount,
    },
    {
      info: `TDS on Winnings @${30}%`,
      value: transaction.tdsDeducted,
      isNegative: transaction.tdsDeducted > 0,
    },
  ]
  return (
    <CustomView style={styles.WithdrawBreakupContainer}>
      <CustomView style={styles.WithdrawRequestedContainer}>
        <CustomText style={styles.WithdrawBreakupKey}>{'Withdrawal Requested'}</CustomText>
        <CustomText style={styles.WithdrawBreakupValue}>₹{addCommasToNumber(transaction.amount)}</CustomText>
      </CustomView>
      <CustomView style={styles.WithdrawBreakupDetailsContainer}>
        <CustomView style = {styles.DeductionContainer}>
        <CustomText style = {styles.DeductionText}>Deductions</CustomText>
        <Icon name={'info-icon-cashier'} onPress={openDeductionInfo} size={18} style={styles.TdsApplicableIcon} color={colors.palette.greyA6A}/>
        </CustomView>
        <CustomView style={styles.WithdrawFeeContainer}>
          <CustomText style={styles.WithdrawBreakupKey}>{`${
            transaction.withdrawType === WithdrawalType.INSTANT ? 'Instant' : 'Standard'
          } withdrawal fee ${transaction.feeRate ? '@' + transaction.feeRate + '%' : ''}`}</CustomText>
          <CustomText style={styles.WithdrawBreakupValue}>
            {transaction.feeAmount > transaction.feeDeducted && !transaction.isRefunded && (
              <CustomText style={styles.FeeRefunded}>{`-₹${transaction.feeAmount}`}</CustomText>
            )}
            {!(Number(transaction.feeDeducted) > 0) && <CustomText style={styles.FreeText}>{' Free'}</CustomText>}
            {Number(transaction.feeDeducted) > 0 &&
              (transaction.isRefunded ? (
                <CustomText style={styles.FeeRefunded}>{`-₹${transaction.feeDeducted}`}</CustomText>
              ) : (
                <CustomText>{`-₹${addCommasToNumber(transaction.feeDeducted)}`}</CustomText>
              ))}
            {!!transaction.isRefunded && Number(transaction.feeDeducted) > 0 && (
              <CustomText style={styles.FreeText}>{' Refunded'}</CustomText>
            )}
          </CustomText>
        </CustomView>
        <CustomView style={styles.TaxesContainer}>
          <CustomText style={styles.WithdrawBreakupKey}>{transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction?.paymentStatus) ? 'TDS Applicable' : 'TDS Deducted' }</CustomText>
          <CustomText style={styles.WithdrawBreakupValue}>
            {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction?.paymentStatus) ? "To be calculated" : transaction.tdsDeducted > 0 ? '- ₹' + addCommasToNumber(transaction.tdsDeducted) : ' ₹' + addCommasToNumber(transaction.tdsDeducted) }
          </CustomText>
        </CustomView>
        {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction?.paymentStatus) ? <CustomView style={styles.TdsApplicable}>
                <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon}/>
                <CustomText style={styles.TdsText}>TDS will be calculated as per your tax ledger at the time of processing your request</CustomText>
              </CustomView> : <CustomView style={styles.TaxesBreakupContainer}>
          {taxBreakup.map(({ info, value, isNegative }, index) => (
            <Fragment key={`info-${index}`}>
              <CustomView style={styles.TaxesItemContainer}>
                <CustomText style={styles.BreakupDetailTexts}>{info}</CustomText>
                <CustomText style={styles.BreakupDetailValues}>
                  {isNegative ? '-' : ''}
                  {'\u20B9'}
                  {addCommasToNumber(fixedToDecimal(value, 2, true, true))}
                </CustomText>
              </CustomView>
            </Fragment>
          ))}
        </CustomView> }
      </CustomView>
      <CustomView style={styles.TotalAmountContainer}>
        <CustomText style={styles.TotalAmountPaidText}>{isTdsDeducted(transaction?.paymentStatus) || transaction.withdrawType === Mode.instant ? 'Net Paid' : "Net Payable"}</CustomText>
        {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction?.paymentStatus) ? <CustomText style = {styles.ToBeCalculatedText}>To be calculated </CustomText> : <CustomText style={styles.TotalAmountPaidValueText}>₹{addCommasToNumber(transaction.creditedAmount)}</CustomText>}
      </CustomView>

      {transaction.withdrawType === WithdrawalType.INSTANT && (
        <CustomImageBackground
          source={images.image_instant_withdraw_background}
          style={styles.InstantWithdrawBackground}
          resizeMode={'stretch'}
        >
          <CustomText style={[styles.InstantWithdrawText, transaction.isRefunded && styles.LineThrough]}>{'Instant Withdrawal'}</CustomText>
        </CustomImageBackground>
      )}
    </CustomView>
  )
}

const BonusRewardDetails = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { subTypeKey, transactionType, source, isReward, depositAmount } = props

  const getDetails = () => {
    if (subTypeKey === 'personal') {
      return { title: 'Target name', value: source }
    } else if (subTypeKey === 'mission') {
      return { title: 'Mission name', value: source }
    } else if (subTypeKey === 'deposit' && transactionType !== TransactionType.DEPOSIT) {
      return { title: 'Applied Promo code', value: source, extra: { title: 'Deposited amount', value: '\u20B9' + addCommasToNumber(depositAmount) } }
    }
    return null
  }

  const details = getDetails()
  if (!details) return null

  return (
    <CustomView style={[styles.BonusRewardDetailsContainer, isReward && styles.RewardDeatilsBg]}>
      <CustomView style={styles.BonusRewardDetails}>
        <CustomText style={styles.BonusDetailTitle}>{details.title}</CustomText>
        <CustomText style={[styles.BonusDetailValue, isReward && styles.RewardsValue]}>{details.value}</CustomText>
      </CustomView>
      {!!details.extra && (
        <CustomView>
          <CustomText ellipsizeMode="clip" numberOfLines={1} style={[styles.CashbackDashedSeparator, styles.MarginTop]}>
            ------------------------------------------------------------------------------------------------------------------------------
          </CustomText>
          <CustomView style={styles.BonusDetailsExtra}>
            <CustomText style={styles.BonusExttaDetailTitle}>{details.extra.title}</CustomText>
            <CustomText style={styles.BonusExttaDetailValue}>{details.extra.value}</CustomText>
          </CustomView>
        </CustomView>
      )}
    </CustomView>
  )
}

function standardTimeout(processedDate, currentDate): boolean {
  return processedDate <= currentDate
}

export const TransactionDetails = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const addIndianLocaleToNumber = (number: number) => {
    return number.toLocaleString('en-In')
  }

  const {
    transaction,
    transactionType,
    statusConfig,
    status,
    amount,
    transactionDetails,
    downloadInvoice,
    downloadingInvoice,
    onRepeatDeposit,
    repeatDepositLoading,
    onReportIssues,
    navigateToHandHistory,
    navigateToLeaderboard,
    onRevert,
    navigateToTournament,
    navigateToPersonalisedTarget,
    ticketRedirection,
    isCtaButtonLoading,
    instantWithdrawMessages
  } = props || {}
  const availableBalance = addIndianLocaleToNumber(transactionDetails?.balance)
  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION
  const isBonus = transactionType === TransactionType.BONUS
  const isSubTypeDeposit = transactionType === TransactionType.DEPOSIT
  const isSubTypeWithdraw = transactionDetails.subTypeKey === TransactionSubType.WITHDRAW
  const isTypeLeaderboard = transactionType === TransactionType.LEADERBOARD || transactionDetails.subTypeKey === TransactionType.LEADERBOARD
  const isTypeGameplay = transactionType === TransactionType.GAMEPLAY
  const isSubTypeWithdrawFeeRefund = transactionDetails.subTypeKey === TransactionSubType.WITHDRAW_FEE_REFUND
  const isDeposit = transactionType === TransactionType.DEPOSIT
  const isTypePersonalisedTarget =
    transactionDetails.subTypeKey === TransactionType.PERSONALISED_TARGET || transactionType === TransactionType.PERSONALISED_TARGET

  const isAutoTdsDeducted = transaction.subTypeKey === 'Auto_TDS_Deduction'

  const showCashBreakup =
    (statusConfig.showCashBreakup || transactionDetails.subTypeKey === TransactionType.CASHBACK) &&
    (transactionDetails.coinsMade || transactionDetails.adjustedCashBack || transactionDetails.lbWinnings || transactionDetails.cashBack)
  const isTourneyRefund =
    transactionType === TransactionType.TOURNEY_WIN_REFUND || transactionDetails.subTypeKey === TransactionType.TOURNEY_WIN_REFUND
  const isTourneyWin = isTourneyRefund && (transaction.transType === 'win' || isReward || isBonus)
  const isTournamentBuyIn = isTourneyRefund && TOURNAMENT_BUY_IN_KEYS.find((value) => transaction.transType === value) !== undefined
  const isWithdrawReverted = status === TransactionStatus.REVERTED
  const isTypeOfc = !isTypeGameplay && transaction.subTypeKey === 'ofc'

  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  const [depositTimer, setDepositTimer] = useState('')
  const timer = useRef(null)
  const [isCopied, setCopied] = useState(false)
  const copiedTimer = useRef()
  const [standardWithdrawTimer, setStandardWithdrawTimer] = useState('')
  // const standardWithdrawTimeStamp = useRef(0)
  const standardWithdrawTimerRef = useRef()
  const [standardCurrentTime, setStandardCurrentTime] = useState(Date.now())

  const processedStandardDate = moment(transactionDetails?.createdDate)
    .add(1, TIME_HANDS.DAYS)
    .hour(23)
    .minute(59)
  const transactionTimeout = standardTimeout(processedStandardDate, new Date())
  const processedDate = addWithDate(transactionDetails?.createdDate, 1, TIME_HANDS.DAYS, DATE_FORMAT.Do_MMM)

  const onCopyTransactionIdPress = () => {
    if (timer.current) {
      clearTimeout(timer.current)
    }
    Clipboard.setString(String(transactionDetails.paymentGatewayTxnId))
    setCopied(true)
    copiedTimer.current = setTimeout(() => {
      setCopied(false)
    }, 3000)
  }

  const startTimer = () => {
    if (timer.current) return null
    setCurrentTimeStamp(Date.now())
    timer.current = setInterval(() => {
      setCurrentTimeStamp(Date.now())
    }, 1000)
  }

  const stopTimer = () => {
    clearInterval(timer.current)
    timer.current = null
  }

  const startTimerForStandardWithdraw = () => {
    standardWithdrawTimerRef.current = setInterval(() => {
      setStandardCurrentTime(Date.now())
    }, 1000)
  }

  const stopTimerForStandardWithdraw = () => {
    clearInterval(standardWithdrawTimerRef.current)
    standardWithdrawTimerRef.current = null
  }

  useEffect(() => {
    if (transactionDetails.withdrawType === WithdrawalType.NORMAL && isTransactionInProgress(status)) {

      const txnDate = new Date(transaction.date)
      txnDate.setDate(txnDate.getDate() + 1)
      txnDate.setHours(23, 59, 59, 999)
      const timeRemaining = txnDate.getTime() - Date.now()
      if (timeRemaining > 0) {
        startTimerForStandardWithdraw(txnDate)
      }
    }
    return stopTimerForStandardWithdraw
  }, [])

  useEffect(() => {
    if (transactionDetails.withdrawType === WithdrawalType.NORMAL) {
      const txnDate = new Date(transactionDetails.feeRefundTime)
      const curTime = Date.now()
      const timer = txnDate.getTime() - curTime
      const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
      if (totalSecondsRemaining > 0) {
        const hours = Math.floor(totalSecondsRemaining / 3600)
        const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
        const seconds = totalSecondsRemaining % 60
        const time = `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`

        setStandardWithdrawTimer(time)
      } else {
        setStandardWithdrawTimer('')
        stopTimerForStandardWithdraw()
      }
    } else {
      setStandardWithdrawTimer('')
      stopTimerForStandardWithdraw()
    }
  }, [standardCurrentTime])

  useEffect(() => {
    if ((isSubTypeDeposit || isSubTypeWithdraw) && shouldFetchTransactionStatus(transaction)) {
      startTimer()
    } else {
      stopTimer()
    }
    return stopTimer
  }, [])

  useEffect(() => {
    if (shouldFetchTransactionStatus(transaction)) {
      const timeout = isSubTypeDeposit
        ? DEPOSIT_FETCH_TIMEOUT
        : transactionDetails.feeRefundTime
          ? getDateDiffInMilliseconds(transactionDetails.date, transactionDetails.feeRefundTime)
          : WITHDRAW_FETCH_TIMEOUT
      const timer = timeout - getDateDiffInMilliseconds(transaction.date, currentTimestamp)

      const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
      const seconds = Math.max(totalSecondsRemaining % 60, 0)
      const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
      const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
      const transactionTimedOut = totalSecondsRemaining <= 0
      if (transactionTimedOut) {
        setDepositTimer('')
        stopTimer()
      } else {
        setDepositTimer(time)
      }
    } else {
      setDepositTimer('')
    }
  }, [currentTimestamp])

  const getCashierTransactionListItemData = () => {
    const title = transactionDetails.subType || transaction.subType
    const time = getFormattedDate(transaction.date, DATE_FORMAT.MMM_DD_H_MM_A)
    const amountText = addIndianLocaleToNumber(amount)
    const amountType =
      transaction.amountType === 'debit'
        ? '-'
        : transaction.amountType === 'credit'
          ? '+'
          : Number(amount) > 0
            ? isTransactionFailed(status) || isWithdrawReverted
              ? ''
              : isTournamentBuyIn
                ? '-'
                : isSubTypeWithdrawFeeRefund
                  ? '+'
                  : TransactionsConfig[transactionType].amountType
            : ''
    const amountSubText =
      isTransactionSuccess(status) || status === TransactionStatus.REVERTED
        ? `${isReward ? 'Total Reward' : 'Closing Bal.'} ₹${availableBalance}`
        : ''
    return { title, time, amountText, amountSubText, amountType }
  }

  const cashierTransactionListItemData = getCashierTransactionListItemData()

  const getLeaderboardTime = (startTime, endTime) => {
    let time = ''
    startTime = new Date(startTime)
    endTime = new Date(endTime)
    if (startTime.getDate() !== endTime.getDate()) {
      time = getFormattedDate(startTime, DATE_FORMAT.MMM_DD_H_MM_A) + ' - ' + getFormattedDate(endTime, DATE_FORMAT.MMM_DD_H_MM_A)
    } else {
      time =
        getFormattedDate(startTime, DATE_FORMAT.MMM_DD) +
        ' (' +
        getFormattedDate(startTime, DATE_FORMAT.h_mm_A) +
        ' - ' +
        getFormattedDate(endTime, DATE_FORMAT.h_mm_A) +
        ')'
    }
    return time
  }

  const leaderboardTime = getLeaderboardTime(transaction.leaderboardStartTime, transaction.leaderboardEndTime)

  const getLeaderboardDetails = () => {
    const stakes = transaction.leaderboardBlinds?.join(', ')
    const miniGameTypeId = transaction.miniGameTypeIds?.[0]
    return { stakes, miniGameTypeId, miniGameTypeIds: transaction.miniGameTypeIds }
  }

  const tournamentDisplayEndTime = new Date(transactionDetails.displayEndTime)

  const leaderboardDetails = isTypeLeaderboard && getLeaderboardDetails()

  const leaderboardStartDate = new Date(transaction.leaderboardStartTime)
  leaderboardStartDate.setMonth(leaderboardStartDate.getMonth() + 6)

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        {isTypeLeaderboard && (
          <CustomView style={styles.LBDateContainer}>
            <CustomView style={styles.LBClockIcon}>
              <Icon name={'stopwatch'} color={colors.palette.blue67} size={16} />
            </CustomView>
            <CustomText style={styles.LBDateText}>{leaderboardTime}</CustomText>
          </CustomView>
        )}
        {isTypeGameplay && <GameplayListItemHeader transaction={transaction} />}

        {isSubTypeDeposit && isTransactionInProgress(status) && !!depositTimer && (
          <CustomView style={styles.DepositTimerContainer}>
            <Icon name={'edit-time'} color={colors.palette.redF27} />
            <CustomText style={styles.DepositTimerText}>{depositTimer}</CustomText>
          </CustomView>
        )}

        {isTypeGameplay ? (
          <CashierTransactionGameplayListItem transaction={transactionDetails} containerStyle={styles.GamePlayListItemContainer} />
        ) : (
          <CashierTransactionListItem
            title={cashierTransactionListItemData.title}
            transactionTime={cashierTransactionListItemData.time}
            amountText={cashierTransactionListItemData.amountText}
            amountSubText={cashierTransactionListItemData.amountSubText}
            CustomIcon={
              TransactionIconConfig[transactionType === TransactionType.DEPOSIT ? 'Deposit' : transactionDetails.subTypeKey]?.[
                getTransactionDetailIconType(status)
              ]
            }
            amountType={cashierTransactionListItemData.amountType}
            leaderboardDetails={isTypeLeaderboard && leaderboardDetails}
          />
        )}

        {isSubTypeWithdraw && !isTransactionFailed(status) && !isWithdrawReverted && (
          <>
            <CustomView style={styles.BankDetailsContainer}>
              <CustomText style={styles.BankDetailsSubText}>
                {isTransactionSuccess(status) ? 'Paid To ' : 'Paying To '}
                <CustomText style={styles.FontMedium}>
                  {transactionDetails.bankName || transactionDetails.paidMode}
                  {transactionDetails.paidTo ? ' - ' + transactionDetails.paidTo : ''}
                </CustomText>
              </CustomText>
            </CustomView>
          </>
        )}
        {isAutoTdsDeducted && <AutoTdsDeductionBreakup data={transactionDetails} />}

        {isSubTypeWithdraw && transactionDetails.withdrawType === WithdrawalType.INSTANT && isTransactionInProgress(status) && (
          <CustomView style={styles.InstantWithdrawMessageContainer}>
            <CustomText style={styles.WithdrawMessageText}>
              {transactionDetails.feeDeducted > 0
                ? transactionDetails.isRefunded
                  ? instantWithdrawMessages.feeRefunded
                  : instantWithdrawMessages.fee
                : instantWithdrawMessages.noFee}
            </CustomText>
            {!!depositTimer && (
              <CustomView style={styles.Timer}>
                <CustomText style={styles.TimerText}>{depositTimer}</CustomText>
              </CustomView>
            )}
          </CustomView>
        )}

        {isSubTypeWithdraw && transactionDetails.withdrawType === WithdrawalType.NORMAL && isTransactionInProgress(status) && standardWithdrawTimer && (
          <CustomView style={styles.InstantWithdrawMessageContainer}>
            <CustomText style={styles.WithdrawMessageText}>{'Estimated resolution time'}</CustomText>
            {!!standardWithdrawTimer && (
              <CustomView style={styles.StandardWithdrawTimer}>
                <CustomText style={styles.TimerText}>{standardWithdrawTimer}</CustomText>
              </CustomView>
            )}
          </CustomView>
        )}

        {isSubTypeWithdraw &&
        transactionDetails.withdrawType !== WithdrawalType.INSTANT &&
        !isWithdrawReverted ? (
          <StatusStepper
            transactionTimeout={transactionTimeout}
            paymentStatus={status.toLowerCase()}
            previousStatus={transactionDetails?.previousStatus}
            processedDate={transactionDetails?.feeRefundTime}
          />
            ) : null}

        {isSubTypeWithdraw && isTransactionFailed(status) && (
          <CustomView style={styles.FailedTextContainer}>
            <CustomText style={styles.FailedText}>
              {transactionDetails.withdrawType === WithdrawalType.INSTANT
                ? 'Amount has been refunded to your PokerBaazi wallet.'
                : transactionDetails?.previousStatus === PaymentStatus.PENDING
                  ? 'Apologies! Your standard withdrawal request has been declined. Please contact our Player Relations team with the Reference Number given below.'
                  : "Transaction failed due to some technical issue from your bank server's end. Amount has been refunded to your PB wallet. Please try placing another withdrawal."}
            </CustomText>
          </CustomView>
        )}

{isSubTypeWithdraw && transactionDetails.withdrawType === WithdrawalType.NORMAL && isTransactionInProgress(status) && !standardWithdrawTimer && (
           <CustomView style={styles.InstantWithdrawMessageContainer}>
           <CustomText style={styles.WithdrawMessageText}>
             {"If money does not get credited to your bank account within the next 48 hrs, please contact your bank with the Transaction ID given below."}
           </CustomText>
         </CustomView>
)}
        {isSubTypeWithdrawFeeRefund && (
          <CustomView style={styles.WithdrawFeeRefundContainer}>
            <CustomText style={styles.WithdrawMessageText}>{'Amount has been refunded to your PokerBaazi wallet.'}</CustomText>
          </CustomView>
        )}

        {isWithdrawReverted && (
          <CustomView style={styles.WithdrawFeeRefundContainer}>
            <CustomText
              style={styles.WithdrawMessageText}
            >{`This withdrawal was reverted by you on ${cashierTransactionListItemData.time}.`}</CustomText>
          </CustomView>
        )}

        <BonusRewardDetails
          subTypeKey={transactionDetails.subTypeKey || transactionType}
          transactionType={transactionType}
          source={transaction.bonusSource || transactionDetails.subType}
          isReward={isReward}
          depositAmount={transactionDetails.depositAmount}
        />

        {isTourneyRefund ? (
          <CustomView style={styles.TransactionStatusBreakupContainer}>
            <TransactionStatusBreakup data={statusConfig} transaction={transaction} StatusTextStyle={styles.StatusTextStyle} />
          </CustomView>
        ) : null}

        {isTourneyRefund && transaction.transType !== 'bounty_win' && (
          <TourneyDetails data={transactionDetails} transType={transaction.transType} isReward={isReward} statusConfig={statusConfig} />
        )}

        {isTypeGameplay && <GameplayStackResetDetails transactions={transactionDetails.transactions} />}

        {isTypeOfc && <OfcRewardDetails data={transactionDetails} />}

        {isSubTypeDeposit && !isTransactionFailed(status) && (
          <>
            {transactionDetails.paymentMethod !== 'NA' && (
              <CustomView style={styles.BankDetailsContainer}>
                <CustomText style={styles.BankDetailsSubText}>
                  {isTransactionSuccess(status) ? 'Paid via ' : 'Paying via '}
                  <CustomText style={styles.FontMedium}>
                    {transactionDetails.paymentMethod}
                    {transactionDetails.paidVia !== transactionDetails.paymentMethod &&
                    transactionDetails.paidVia !== 'NA' &&
                    transactionDetails.paidVia !== 'razorpay'
                      ? ' - ' + transactionDetails.paidVia
                      : ''}
                  </CustomText>
                </CustomText>
              </CustomView>
            )}

            {!!transactionDetails.amountToBeCredited && (
              <DepositBreakupGst data={transactionDetails} containerStyle={styles.BreakupContainer} />
            )}

            <DepositCodeDetails data={transactionDetails} ticketRedirection={ticketRedirection} />
          </>
        )}
        {isSubTypeDeposit && isTransactionFailed(status) && (
          <CustomView style={styles.FailedTextContainer}>
            {!!transactionDetails.paymentGatewayTxnId && (
              <CustomView>
                <CustomView style={styles.RowCenter}>
                  <CustomText numberOfLines={1} style={styles.TransactionId}>
                    Transaction ID: {transactionDetails.paymentGatewayTxnId}
                  </CustomText>
                  <CustomTouchableOpacity activeOpacity={1} onPress={onCopyTransactionIdPress} style={styles.RowCenter}>
                    <CopyIcon color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
                    {isCopied && <CustomText style={styles.CopiedText}>{'COPIED '}</CustomText>}
                  </CustomTouchableOpacity>
                </CustomView>
                <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
                  ------------------------------------------------------------------------------------------------------------------------------
                </CustomText>
              </CustomView>
            )}
            <CustomText style={styles.FailedText}>
              {`If money was deducted from your bank account, kindly contact your bank ${
                transactionDetails.paymentGatewayTxnId ? ' with the Transaction ID' : ''
              }.`}
            </CustomText>
            {/* <CustomView style={styles.Timer}>
            <CustomText style={styles.TimerText}>{'00:28:38'}</CustomText>
          </CustomView> */}
          </CustomView>
        )}

        {isSubTypeWithdraw && status !== TransactionStatus.FAILED && !isWithdrawReverted && <WithdrawalBreakup transaction={transactionDetails} status={status} />}

        {showCashBreakup ? (
          <CustomView style={styles.CashbackContainer}>
            <CustomView style={styles.CoinsMadeContainer}>
              <CustomText style={styles.CoinsMadeTitle}>Coins Made</CustomText>
              <CustomText style={styles.CoinsMadeValue}>₹{addCommasToNumber(transactionDetails.coinsMade) || 0}</CustomText>
            </CustomView>
            <CustomView style={styles.CashbackDetailsContainer}>
              <CustomView style={styles.CashbackRowContainer}>
                <CustomText style={styles.Title}>Cashback Generated</CustomText>
                <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transactionDetails.cashBack) || 0}</CustomText>
              </CustomView>
              <CustomView style={styles.CashbackSeparator} />
              <CustomView style={styles.CashbackRowContainer}>
                <CustomText style={styles.Title}>Leaderboard Winnings</CustomText>
                <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transactionDetails.lbWinnings) || 0}</CustomText>
              </CustomView>
              <CustomText ellipsizeMode="clip" numberOfLines={1} style={[styles.CashbackDashedSeparator, styles.MarginTop]}>
                ------------------------------------------------------------------------------------------------------------------------------
              </CustomText>
              <CustomView style={[styles.CashbackRowContainer, styles.MarginTop]}>
                <CustomText style={styles.Title}>Adjusted Cashback</CustomText>
                <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transactionDetails.adjustedCashBack) || 0}</CustomText>
              </CustomView>
              <CustomView style={styles.NetCashbackSeparator} />
              <CustomView style={styles.CashbackRowContainer}>
                <CustomText style={styles.NetTitle}>Cashback received</CustomText>
                <CustomText style={styles.NetValue}>
                  ₹
                  {addCommasToNumber(
                    +(transactionDetails.cashBack - transactionDetails.lbWinnings - transactionDetails.adjustedCashBack).toFixed(2),
                  ) || 0}
                </CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
        ) : null}

        {isTypeLeaderboard && <LeaderboardDetails transactionDetails={transactionDetails} isReward={isReward} />}

        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>

      {isSubTypeDeposit && !isTransactionInProgress(status) && (
        <CardView style={styles.BottomCTAContainer}>
          {isTransactionSuccess(status) && getDateDiffInMilliseconds('2023-10-01 00:00:00', transaction.date) > 0 && (
            <CustomTouchableOpacity style={styles.InvoiceButton} onPress={downloadInvoice}>
              {downloadingInvoice ? (
                <ActivityIndicator size={'small'} color={colors.inverseLoaderColor} />
              ) : (
                <>
                  <DownloadIcon />
                  <CustomText style={styles.InvoiceText}>{'Invoice'}</CustomText>
                </>
              )}
            </CustomTouchableOpacity>
          )}
          {(isTransactionFailed(status) || isTransactionSuccess(status)) && (
            <CustomTouchableOpacity onPress={onRepeatDeposit} style={styles.RepeatButton}>
              {repeatDepositLoading ? (
                <ActivityIndicator size={'small'} color={colors.palette.white} />
              ) : (
                <>
                  <RepeatIcon />
                  <CustomText style={styles.RepeatText}>{isTransactionFailed(status) ? 'Retry' : 'Repeat'}</CustomText>
                </>
              )}
            </CustomTouchableOpacity>
          )}
        </CardView>
      )}

      {isSubTypeWithdraw && statusConfig.showRevert && !transaction.isFraud && transactionDetails.withdrawType === WithdrawalType.NORMAL && (
        <CardView style={[styles.BottomCTAContainer, styles.PaddingReset]}>
          {
            <CustomView style={styles.RevertContainer}>
               <CustomLinearGradient colors={[colors.palette.blueEE, colors.palette.blueF4F]} style= {styles.RevertMessageContainer}>
                  <CustomText style={styles.RevertMsgText}>
                      {'Full amount will be refunded on revert'}
                  </CustomText>
              </CustomLinearGradient>
              <CustomTouchableOpacity style={styles.RepeatButton} onPress={onRevert}>
                <RepeatIcon />
                <CustomText style={styles.RepeatText}>{'Revert'}</CustomText>
              </CustomTouchableOpacity>
            </CustomView>
          }
        </CardView>
      )}

      {isTypeGameplay && transactionDetails.showHandHistory && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToHandHistory}>
              <CustomText style={styles.RepeatText}>{'View Hand History'}</CustomText>
            </CustomTouchableOpacity>
          }
        </CardView>
      )}

      {isTypeLeaderboard && !!transactionDetails.leaderboardId && leaderboardStartDate.getTime() > Date.now() && (
        <CardView style={styles.BottomCTAContainer}>
          <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToLeaderboard}>
            {isCtaButtonLoading ? (
              <ActivityIndicator size={'small'} color={colors.palette.white} />
            ) : (
              <CustomText style={styles.RepeatText}>{'Visit My Leaderboard'}</CustomText>
            )}
          </CustomTouchableOpacity>
        </CardView>
      )}

      {isTypePersonalisedTarget && transactionDetails.targetId && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToPersonalisedTarget}>
              <CustomText style={styles.RepeatText}>{'View Target'}</CustomText>
            </CustomTouchableOpacity>
          }
        </CardView>
      )}

      {isTourneyRefund && tournamentDisplayEndTime.getTime() > Date.now() && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToTournament}>
              <CustomText style={styles.RepeatText}>{'View Tournament Details'}</CustomText>
            </CustomTouchableOpacity>
          }
        </CardView>
      )}
    </CustomView>
  )
}
