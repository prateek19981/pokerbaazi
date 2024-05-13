import { CashierTransactionGameplayListItem, CashierTransactionListItem, CustomImage, CustomImageBackground, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, GameTypeBadge, GameplayListItemHeader, Icon } from '@components'
import { PRIZE_TYPES, TOURNAMENT_BUY_IN_KEYS, TransactionStatus, TransactionSubType, TransactionType, TransactionsConfig, getTransactionDetailIconType, getTransactionStatusConfig, isTdsDeducted, isTransactionFailed, isTransactionInProgress, isTransactionSuccess, shouldFetchTransactionStatus } from '@constants'
import { useTheme } from '@theme'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { makeStyles } from './transaction-list-item-v2.styles'

import DepositFailed from './assets/deposit-failed.svg'
import DepositInProgressIcon from './assets/deposit-in-progress.svg'
import DepositSuccessIcon from './assets/deposit-success-icon.svg'
import FirstRankIcon from './assets/first-rank-icon.svg'
import OffersIcon from './assets/offers-icon.svg'
import RepeatIcon from './assets/repeat-icon.svg'
import SecondRankIcon from './assets/second-rank-icon.svg'
import ThirdRankIcon from './assets/third-rank-icon.svg'
import WithdrawFeeRefundIcon from './assets/withdraw-fee-refund.svg'
import WithdrawRevertedIcon from './assets/withdraw-reverted.svg'
import WithdrawSuccessIcon from './assets/withdraw-success.svg'

import { Lotties, getImage } from '@assets'
import { useStores } from '@models'
import { BlurView } from '@react-native-community/blur'
import { useNavigation } from '@react-navigation/native'
import {
  DATE_FORMAT,
  Device,
  TRACK_EVENTS,
  addCommasToNumber,
  getFormattedDate,
  images,
  trackEventCleverTap,
} from '@utils'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import DepositTimer from '../deposit-timmer/deposit-timmer'
import { TransactionStatusBreakup } from '../transaction-status-breakup/transaction-status-breakup'
import InstantTimer from '../withdraw-timmer/instant-timmer'
import StandardTimer from '../withdraw-timmer/standard-timmer'

export const TransactionIconConfig = {
  [TransactionSubType.DEPOSIT]: {
    [TransactionStatus.PENDING]: DepositInProgressIcon,
    [TransactionStatus.SUCCESS]: DepositSuccessIcon,
    [TransactionStatus.FAILED]: DepositFailed
  },
  [TransactionSubType.WITHDRAW]: {
    [TransactionStatus.PENDING]: DepositInProgressIcon,
    [TransactionStatus.SUCCESS]: WithdrawSuccessIcon,
    [TransactionStatus.FAILED]: DepositFailed,
    [TransactionStatus.REVERTED]: WithdrawRevertedIcon,
  },
  [TransactionSubType.WITHDRAW_FEE_REFUND]: {
    [TransactionStatus.SUCCESS]: WithdrawFeeRefundIcon,
  }
}

interface DepositTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  onRevertPress: FunctionType
  showWithdrawRevertedAnimation: boolean
  setShowWithdrawRevertedAnimationId: FunctionType
  refreshTransactionListWithoutLoading: FunctionType
  instantWithdrawMessages: ObjectType
}

interface RewardAnimationProps {
  showWithdrawRevertedAnimation: boolean
  cashierTransactionListItemData: ObjectType
  transaction
  transactionType: TransactionType
  feeType: string
  status: string
  setShowWithdrawRevertedAnimationId: FunctionType
}

interface TransactionItemFooterProps {
  transaction
  isStandardTimer?: boolean
  setIsStandardTimer: FunctionType
  refreshTransactionListWithoutLoading: FunctionType
  showRevert?: boolean
  status: string
  feeType: string
  onRevertPress?: FunctionType
}

const Mode = {
  instant: "instant",
  normal: "normal"
}

const TransactionItemFooter = React.memo(({ transaction, isStandardTimer = false, setIsStandardTimer, refreshTransactionListWithoutLoading, showRevert = false, status, feeType, onRevertPress = () => {} }: TransactionItemFooterProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomView>
      <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
        ------------------------------------------------------------------------------------------------------------------------------
      </CustomText>
      <CustomView style={styles.FooterContainer}>
        <CustomView style={styles.ColumnContainer}>
          <CustomText style={styles.DeductionValue}>
            {transaction.feeAmount > transaction.feeDeducted && !transaction.isRefunded && <CustomText style={styles.FeeRefunded}>{`-₹${addCommasToNumber(transaction.feeAmount)} `}</CustomText>}
            {!(Number(transaction.feeDeducted) > 0) && <CustomText style={styles.FreeText}>{'Free'}</CustomText>}
            {(Number(transaction.feeDeducted) > 0) && <CustomText style={!!transaction.isRefunded && styles.LineThrough}>{`-₹${addCommasToNumber(transaction.feeDeducted)}`}</CustomText>}
            {!!transaction.isRefunded && (Number(transaction.feeDeducted) > 0) && <CustomText style={styles.FreeText}>{' Refunded'}</CustomText>}
          </CustomText>
          <CustomText style={styles.DeductionTitle}>{feeType || 'Fee Deducted'}</CustomText>
        </CustomView>
        <CustomView style={styles.ColumnContainer}>
        {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction.status) ? <CustomText style={styles.DeductionValue}>To be calculated</CustomText> : <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.tdsDeducted) || 0}</CustomText> }
          <CustomText style={styles.DeductionTitle}>{isTdsDeducted(transaction.status) || transaction.withdrawType === Mode.instant ? 'TDS Deducted' : 'TDS Applicable'}</CustomText>
        </CustomView>
        {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction.status) ? "" : <CustomView style={styles.AmountCreditContainer}>
          <CustomView>
            <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.creditedAmount) || 0}</CustomText>
            <CustomText style={styles.DeductionTitle}>
            {isTdsDeducted(transaction?.status) || transaction.withdrawType === Mode.instant ? 'Net Paid' : "Net Payable"}
              </CustomText>
          </CustomView>
        </CustomView> }
      </CustomView>
      {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction.status) && <CustomView style={styles.TdsApplicable}>
                <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon}/>
                <CustomText style={styles.TdsText}>TDS will be calculated as per your tax ledger at the time of processing your request</CustomText>
              </CustomView>}
      <CustomView style={styles.WithdrawBankDetailsContainer}>
        <CustomText style={styles.BankDetailsSubText}>
          {isTransactionSuccess(status) ? 'Paid To ' : 'Paying To '}
          <CustomText style={styles.FontMedium}>{transaction.bankName || transaction.paidMode}{transaction.paidTo ? ' - ' + transaction.paidTo : ''}</CustomText>
        </CustomText>
      </CustomView>
      {showRevert && <CustomView>
        {isStandardTimer && <StandardTimer transaction={transaction} source='listItem' isStandardTimer={isStandardTimer} setIsStandardTimer={setIsStandardTimer} refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading} />}
        <CustomView style={[styles.RevertButtonContainer, !isStandardTimer && styles.RevertContainerWithNoTimer]}>
          <CustomTouchableOpacity
            style={styles.RevertButton}
            onPress={onRevertPress}
          >
            <RepeatIcon />
            <CustomText style={styles.RevertText}>{'Revert'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>}
    </CustomView>
  )
})

const LeaderBoardTransactionItem = React.memo((props: { transaction }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { transaction } = props

  const getLeaderboardTime = (startTime, endTime) => {
    let time = ''
    startTime = new Date(startTime)
    endTime = new Date(endTime)
    if (startTime.getDate() !== endTime.getDate()) {
      time = getFormattedDate(startTime, DATE_FORMAT.MMM_DD_H_MM_A) + ' -\n' + getFormattedDate(endTime, DATE_FORMAT.MMM_DD_H_MM_A)
    } else {
      time = getFormattedDate(startTime, DATE_FORMAT.MMM_DD) + ' (' + getFormattedDate(startTime, DATE_FORMAT.h_mm_A) + ' - ' + (Device.screenWidth < 360 ? '\n' : '') + getFormattedDate(endTime, DATE_FORMAT.h_mm_A) + ')'
    }
    return time
  }

  const time = getLeaderboardTime(transaction.leaderboardStartTime, transaction.leaderboardEndTime)

  return (
    <CustomView>
      <CustomView style={styles.LBItemContainer}>
        <CustomView style={styles.RowCenter}>
          <CustomImage source={getImage('blinds_icon')} style={styles.LBBlindsIcon} />
          <CustomText style={styles.LBTitle}>{transaction.stakesGroup} ({transaction.leaderboardBlinds?.join(', ')})</CustomText>
        </CustomView>
        <CustomView style={styles.JustifyRight}>
          <CustomView style={styles.StopWatchIconContainer}>
            <Icon name={'stopwatch'} size={20} />
          </CustomView>
          <CustomText style={styles.LBDate}>{time}</CustomText>
        </CustomView>
      </CustomView>
      <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
        ------------------------------------------------------------------------------------------------------------------------------
      </CustomText>

    </CustomView>
  )
})

const ANIMATION_WIDTH = Device.screenWidth + 60

const RewardShimmer = React.memo(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const width = useSharedValue(ANIMATION_WIDTH)

  const animateStyle = useAnimatedStyle(() => {
    return {
      height: '100%',
      width: width.value,
      flexDirection: 'row',
      justifyContent: 'flex-end'
    }
  })

  const animateAgain = useCallback(() => {
    'worklet'
    width.value = 0
    width.value = withTiming(ANIMATION_WIDTH, { duration: 2000 })
  }, [])

  useEffect(() => {
    animateAgain()
  }, [])

  return (
    <CustomView style={styles.SlideAnimationContainer}>
      <Animated.View style={animateStyle}>
        <CustomView style={styles.SlideAnimation} />
        <CustomView style={styles.SlideAnimation} />
      </Animated.View>
    </CustomView>
  )

})

const InstantWithdrawTagAnimation = React.memo(({ showLineThrough }: { showLineThrough: boolean}) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const translateX = useSharedValue(showLineThrough ? 0 : 150)

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }]
    }
  })

  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
      opacity: translateX.value < 10 ? 1 : 0
    }
  })

  const animateAgain = useCallback(() => {
    'worklet'
    translateX.value = 150
    translateX.value = withTiming(0, { duration: 1500 })
  }, [])

  useEffect(() => {
    if (!showLineThrough) {
      animateAgain()
    }
  }, [])

  return (
    <CustomView style={styles.InstantWithdrawTagContainer}>
      <Animated.View style={animatedStyle}>
        <CustomImageBackground
          source={images.image_instant_withdraw_background}
          style={styles.InstantWithdrawBackground}
          resizeMode={'stretch'}
        >
          <Animated.Text style={[textAnimatedStyle, styles.InstantWithdrawText, showLineThrough && styles.LineThrough]}>
            {'Instant Withdrawal'}
          </Animated.Text>
        </CustomImageBackground>
      </Animated.View>
    </CustomView>
  )

})

const REVERTED_ANIMATION_TIME = 500

const RevertedAnimation = React.memo((props: RewardAnimationProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { showWithdrawRevertedAnimation, cashierTransactionListItemData, transaction, transactionType, feeType, status, setShowWithdrawRevertedAnimationId } = props

  const blurBackgroundOpacity = useSharedValue(0)
  const revertedImageScale = useSharedValue(0)
  const revertedItemopacity = useSharedValue(0)

  const blurBackgroundAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: blurBackgroundOpacity.value
    }
  })

  const revertedImageAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: revertedImageScale.value }]
    }
  })

  const revertedItemAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: revertedItemopacity.value
    }
  })

  const changeRevertedItemOpacity = useCallback(() => {
    'worklet'
    revertedItemopacity.value = 0
    revertedItemopacity.value = withTiming(1, { duration: REVERTED_ANIMATION_TIME })
  }, [])

  const changeRevertedImageScale = useCallback(() => {
    'worklet'
    revertedImageScale.value = 0
    revertedImageScale.value = withTiming(1, { duration: REVERTED_ANIMATION_TIME }, changeRevertedItemOpacity)
  }, [])

  const changeBlurBackgroundOpacity = useCallback(() => {
    'worklet'
    blurBackgroundOpacity.value = 0
    blurBackgroundOpacity.value = withTiming(1, { duration: REVERTED_ANIMATION_TIME }, changeRevertedImageScale)
  }, [])

  useEffect(() => {
    if (showWithdrawRevertedAnimation) {
      changeBlurBackgroundOpacity()
    }
    setTimeout(() => {
      setShowWithdrawRevertedAnimationId('')
    }, REVERTED_ANIMATION_TIME * 20)
  }, [])

  const ImageComponent = showWithdrawRevertedAnimation ? Animated.Image : CustomImage
  const BlurComponent = showWithdrawRevertedAnimation ? Animated.View : CustomView

  return (<>
    <CustomView>
      <CustomView>
        <CashierTransactionListItem
          title={'Withdraw Inprogress'}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          CustomIcon={TransactionIconConfig[transaction.subTypeKey]?.[getTransactionDetailIconType(TransactionStatus.PENDING)]}
          amountType={TransactionsConfig[transactionType].amountType}
        />
        <TransactionItemFooter
          transaction={transaction}
          feeType={feeType}
          status={status}
          setIsStandardTimer={() => {}}
          refreshTransactionListWithoutLoading={() => {}}
        />
        <BlurComponent style={[styles.BlurBackground, showWithdrawRevertedAnimation && blurBackgroundAnimatedStyle]}>
          {Device.isIOS ? (
            <BlurView style={styles.BlurView} blurAmount={2} blurType={'light'} />
          ) : (
              <CustomView style={styles.RevertedNormalView} />
          )}
        </BlurComponent>
        <CustomView style={styles.RevertedIconContainer}>
          <ImageComponent source={images.image_withdraw_revert} style={[styles.RevertedImage, showWithdrawRevertedAnimation && revertedImageAnimatedStyle]} />
        </CustomView>
      </CustomView>
      <BlurComponent style={showWithdrawRevertedAnimation && revertedItemAnimatedStyle}>
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          CustomIcon={TransactionIconConfig[transaction.subTypeKey]?.[getTransactionDetailIconType(status)]}
          containerStyle={styles.WithdrawRevertedGap}
          amountType={''}
        />
      </BlurComponent>
      <Animated.View style={[styles.WithdrawFeeRefundContainer, showWithdrawRevertedAnimation && revertedItemAnimatedStyle]}>
        <CustomText style={styles.WithdrawRefundText}>{`This withdrawal was reverted by you on ${cashierTransactionListItemData.time}.`}</CustomText>
      </Animated.View>
    </CustomView>
  </>)
})

export const TournamentRankBadge = ({ rank }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (rank > 3 || rank < 1) return null
  return (<CustomView style={styles.TournamentRankBadge}>
    {rank === 1 ? <FirstRankIcon /> : rank === 2 ? <SecondRankIcon /> : <ThirdRankIcon />}
  </CustomView>)
}

export const TransactionListItemV2 = React.memo((props: DepositTransactionListItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const { transaction, transactionType, onRevertPress, showWithdrawRevertedAnimation, setShowWithdrawRevertedAnimationId, refreshTransactionListWithoutLoading, instantWithdrawMessages } = props
  // const showWithdrawRevertedAnimation = true
  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status, transaction.transType || transaction.creditedAs)
  const status = transaction.status?.trim().toUpperCase().replaceAll(/[ -]/g, '_')

  const { gstApplicableOnDeposit = false, processingFee = 0 } = transaction || {}
  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION
  const isBonus = transactionType === TransactionType.BONUS
  const isSubTypeDeposit = transactionType === TransactionType.DEPOSIT
  const isSubTypeWithdraw = transaction.subTypeKey === TransactionSubType.WITHDRAW
  const isTypeLeaderboard = transactionType === TransactionType.LEADERBOARD || transaction.subTypeKey === TransactionType.LEADERBOARD
  const isTypeGameplay = transactionType === TransactionType.GAMEPLAY
  const isSubTypeWithdrawFeeRefund = transaction.subTypeKey === TransactionSubType.WITHDRAW_FEE_REFUND
  const isDeposit = transactionType === TransactionType.DEPOSIT
  const isDepositNeft = isDeposit && transaction?.gatewayFees?.totalAmountWithFeeGst === 0 // gateway breakup null case.
  const isTourneyRefund = transactionType === TransactionType.TOURNEY_WIN_REFUND || transaction.subTypeKey === TransactionType.TOURNEY_WIN_REFUND
  const isTourneyRefundWithGst = (isTourneyRefund && transaction.subTypeKey === TransactionSubType.WINNINGS && processingFee)
  const isTourneyWin = isTourneyRefund && (transaction.transType === 'win' || isReward || isBonus)
  const isTournamentBuyIn = isTourneyRefund && TOURNAMENT_BUY_IN_KEYS.find((value) => transaction.transType === value) !== undefined
  const isTypeOfc = !isTypeGameplay && transaction.subTypeKey === 'ofc'

  const isWithdrawReverted = status === TransactionStatus.REVERTED

  const depositCode = isSubTypeDeposit && !isTransactionFailed(status) && transaction.depositCode
  const isInstantWithdraw = transaction.withdrawType === 'instant'

  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [isStandardTimer, setIsStandardTimer] = useState(false)
  const [showTimer, setShowTimer] = useState(shouldFetchTransactionStatus(transaction))

  // const [isInstantWithdrawTagVisible, setIsInstantWithdrawTagVisible] = useState(true)
  // const animatedValue = useSharedValue(0)

  // const instantWithdrawTagStyle = useAnimatedStyle(() => {
  //   return {
  //     // width: animatedValue.value * 140
  //   }
  // })

  // useFocusEffect(() => {
  //   if (!animatedValue.value) {
  //     animateTiming(animatedValue, 1, { duration: 500 })
  //   }
  // })

  useEffect(() => {
    if (transaction.withdrawType === 'normal' && isTransactionInProgress(status)) {
      const txnDate = new Date(transaction.date)
      txnDate.setDate(txnDate.getDate() + 1)
      txnDate.setHours(23, 59, 59, 999)
      const timeRemaining = txnDate.getTime() - Date.now()
      if (timeRemaining > 0) {
        setIsStandardTimer(true)
      }
    }
    return () => setIsStandardTimer(false)
  }, [])

  const addIndianLocaleToNumber = (number:number) => {
    return number.toLocaleString('en-In')
  }
  const amount = isTourneyRefundWithGst ? transaction.winningAmount : (transaction.netCashBack || transaction.amount)
  const availableBalance = addIndianLocaleToNumber(transaction.balance)

  const navigation = useNavigation()

  const getEventData = () => {
    let customData = null
    let eventName = ''
    if (transactionType === TransactionType.DEPOSIT) {
      eventName = TRACK_EVENTS.DEPOSIT_CARD_CLICKED
      customData = {
        amount,
        processing_fee: +((amount * transaction.gatewayFeeRate) / 100).toFixed(2) || 0,
      }
    } else if (transactionType === TransactionType.WITHDRAWALS) {
      eventName = TRACK_EVENTS.WITHDRAWAL_CARD_CLICKED
      customData = {
        amount,
        processing_fee: transaction.feeDeducted || 0,
        tds: transaction.tdsDeducted || 0,
        mode: transaction.paidMode || '',
      }
    } else if (transactionType === TransactionType.LEADERBOARD) {
      let transformedMiniGameTypeIds = transaction?.miniGameTypeIds
      if (typeof transaction?.miniGameTypeIds === 'string') {
        transformedMiniGameTypeIds = transaction.miniGameTypeIds.split(',')
      }
      eventName = TRACK_EVENTS.LEADERBOARD_CARD_CLICKED
      customData = {
        leaderboard_name: transaction?.tournament || transaction?.subType || '',
        game_type: transformedMiniGameTypeIds?.length ? transformedMiniGameTypeIds[0] : transaction.miniGameTypeId || '',
        big_blind: transaction?.leaderboardBlinds?.join(', ') || '',
        reward: transaction.amount || '',
        // prizepool: transaction.stakesGroup || '',
        list_type: transaction?.txnType || '',
      }
    } else if (transactionType === TransactionType.REWARDS) {
      let transformedMiniGameTypeIds = transaction?.miniGameTypeIds
      if (typeof transaction?.miniGameTypeIds === 'string') {
        transformedMiniGameTypeIds = transaction.miniGameTypeIds.split(',')
      }
      eventName = TRACK_EVENTS.REWARD_CARD_CLICKED
      customData = {
        leaderboard_name: transaction.tournament || transaction.subType || '',
        game_type: transformedMiniGameTypeIds?.length ? transformedMiniGameTypeIds[0] : transaction.miniGameTypeId || '',
        big_blind: transaction?.leaderboardBlinds?.join(', ') || '',
        reward: transaction?.amount || 0,
        // prizepool: transaction.stakesGroup || '',
        list_type: transaction?.txnType || '',
      }
    }
    return { customData, eventName }
  }
  const navigateToTransactionDetails = useCallback(() => {
    const eventData = getEventData()
    if (eventData.eventName) {
      trackEventCleverTap(eventData.eventName, rootStore?.AuthStore, eventData.customData)
    }

    navigation.navigate('CashierTransactionDetails', {
      transaction,
      transactionType,
      statusConfig,
      status,
      amount,
      onRevert: () => onRevertPress(false),
    })
  }, [transaction, transactionType, statusConfig, status, amount])

  const getFeeType = transactionType !== TransactionType.WITHDRAWALS ? '' : !isTdsDeducted(transaction.status) && transaction.withdrawType === Mode.normal ? 'Fee Applicable' : 'Fee Deducted'

  const cashierTransactionListItemData = useMemo(() => {
    const title = transaction.subType
    const time = getFormattedDate(transaction.date, DATE_FORMAT.MMM_DD_H_MM_A)
    const amountText = addIndianLocaleToNumber(amount)
    const amountType = transaction.amountType === 'debit' ? '-' : transaction.amountType === 'credit' ? '+' : Number(amount) > 0 ? (isTransactionFailed(status) ? '' : ((isTournamentBuyIn) ? '-' : isSubTypeWithdrawFeeRefund ? '+' : TransactionsConfig[transactionType].amountType)) : ''
    const amountSubText = isDeposit ? (transaction.gatewayFeeRate ? `${transaction.gatewayFeeRate}% Processing fee` : '') : (isTransactionSuccess(status) || status === TransactionStatus.REVERTED ? `${isReward ? 'Total Reward' : 'Closing Bal.'} ₹${availableBalance}` : '')
    return { title, time, amountText, amountSubText, amountType }
  }, [transaction, transactionType])

  // const cashierTransactionListItemData = getCashierTransactionListItemData()

  return (
    <CustomTouchableOpacity
      style={[styles.Container, (!!depositCode || isTimerRunning || isInstantWithdraw) && styles.PaddingGap, (isTypeLeaderboard || isTypeOfc) && styles.GameBadgeMargin, isReward && styles.RewardContainer]}
      onPress={navigateToTransactionDetails}
      testID={`${transactionType + transaction.transId}`}
    >

      {isWithdrawReverted && <RevertedAnimation
        showWithdrawRevertedAnimation={showWithdrawRevertedAnimation}
        cashierTransactionListItemData={cashierTransactionListItemData}
        transaction={transaction}
        transactionType={transactionType}
        feeType={getFeeType}
        status={status}
        setShowWithdrawRevertedAnimationId={setShowWithdrawRevertedAnimationId}
      />}
      {isTypeLeaderboard && <LeaderBoardTransactionItem transaction={transaction} />}
      {isTypeGameplay && <GameplayListItemHeader transaction={transaction} />}

      {isTypeOfc && <CustomView>
        <CustomView style={styles.OfcDetailsContainer}>
          <CustomImage source={getImage('blinds_icon')} style={styles.OfcBlindsIcon} />
          <CustomText style={styles.OfcBlindsText}>{`${transaction.category} (${transaction.ofcBlinds})`}</CustomText>
        </CustomView>
        <CustomView style={styles.DashContainer}>
          {Array(50)
            .fill(0)
            .map((_, i) => (
              <CustomView key={`dash-${i}`} style={styles.Dash} />
            ))}
        </CustomView>
      </CustomView>}

      {isTypeGameplay ? (
        <CashierTransactionGameplayListItem
          transaction={transaction}
          containerStyle={styles.MarginTop}
        />
      ) : (!isWithdrawReverted &&
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          CustomIcon={TransactionIconConfig[transactionType === TransactionType.DEPOSIT ? 'Deposit' : transaction.subTypeKey]?.[getTransactionDetailIconType(status)]}
          containerStyle={isTypeLeaderboard ? styles.MarginTopLeaderboard : isWithdrawReverted && styles.WithdrawRevertedGap}
          amountType={cashierTransactionListItemData.amountType}
          isReward={isReward}
        />
      )}

      {isSubTypeWithdraw && statusConfig.showBreakup && (
        <TransactionItemFooter
          transaction={transaction}
          // showBreakup={showBreakup}
          feeType={getFeeType}
          showRevert={statusConfig.showRevert && !transaction.isFraud && transaction.withdrawType !== 'instant'}
          onRevertPress={onRevertPress}
          status={status}
          isStandardTimer={isStandardTimer}
          setIsStandardTimer={setIsStandardTimer}
          refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading}
        />
      )}

      {isSubTypeWithdraw && transaction.withdrawType === 'instant' && isTransactionInProgress(status) && (
        <CustomView style={styles.InstantWithdrawMessageContainer}>
          <CustomText style={styles.WithdrawRefundText}>
            {transaction.feeDeducted > 0 ? (transaction.isRefunded ? instantWithdrawMessages.feeRefunded : instantWithdrawMessages.fee) : instantWithdrawMessages.noFee}
          </CustomText>

          {showTimer && <InstantTimer source={'item'} transaction={transaction} refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading} setIsInstantTimer={setShowTimer} />}
        </CustomView>
      )}

      {isSubTypeWithdraw && isTransactionFailed(status) && <CustomView style={styles.FailedTextContainer}>
        <CustomText style={styles.FailedText}>
          {'Amount has been refunded to your PokerBaazi wallet.'}
        </CustomText>
      </CustomView>}

      {isSubTypeWithdrawFeeRefund && (
        <CustomView style={styles.WithdrawFeeRefundContainer}>
          <CustomText style={styles.WithdrawRefundText}>{'Amount has been refunded to your PokerBaazi wallet.'}</CustomText>
        </CustomView>
      )}

      {isSubTypeDeposit && (isTransactionFailed(status) ? (
        <CustomView style={styles.FailedTextContainer}>
          <CustomText style={styles.FailedText}>
            {`If money was deducted from your bank account, kindly contact your bank${transaction.paymentGatewayTxnId ? ' with the Transaction ID' : ''}.`}
          </CustomText>
          {/* <CustomView style={styles.Timer}>
            <CustomText style={styles.TimerText}>{'00:28:38'}</CustomText>
          </CustomView> */}
        </CustomView>
      ) : ((transaction.paymentMethod !== 'NA' && isTransactionInProgress(status)) || !isTransactionInProgress(status)) && (
        <CustomView style={styles.BankDetailsContainer}>
          {transaction.paymentMethod !== 'NA' && <CustomText style={[styles.BankDetailsSubText, isTransactionInProgress(status) && styles.TextAlignCenter]}>
            {isTransactionSuccess(status) ? 'Paid via ' : 'Paying via '}
            <CustomText style={styles.FontMedium}>{transaction.paymentMethod}</CustomText>
          </CustomText>}
          {isTransactionSuccess(status) && transaction.paymentMethod !== 'NA' &&
            <CustomView style={styles.BankDetailSeparator} />}
          {isTransactionSuccess(status) &&
            <CustomText style={[styles.BankDetailsSubTextRight, transaction.paymentMethod === 'NA' && styles.TextAlignCenter]}>
              {'Closing Bal. '}
              <CustomText style={styles.FontMedium}>{'₹'}{addIndianLocaleToNumber(transaction.balance)}</CustomText>
            </CustomText>
          }
        </CustomView>
      ))}

      {!!depositCode && (
        <CustomImageBackground source={images.image_deposit_code_background} style={styles.DepositCodeBackground} resizeMode={'stretch'}>
          <OffersIcon />
          <CustomText style={styles.DepositCode}>{depositCode}</CustomText>
        </CustomImageBackground>
      )}

      {isSubTypeDeposit && showTimer && <DepositTimer transaction={transaction} source={'item'} refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading} setIsTimerRunning={setIsTimerRunning} isTimerRunning={isTimerRunning} setShowTimer={setShowTimer} />}

      {isInstantWithdraw && <InstantWithdrawTagAnimation showLineThrough={isTransactionFailed(status) || transaction.isRefunded} />}

      {isTypeLeaderboard && <GameTypeBadge gameId={transaction.miniGameTypeIds?.[0]} styles={styles} miniGameTypeIds={transaction.miniGameTypeIds} />}

      {isTypeOfc &&
        <CustomView style={styles.StakeContainer}>
            <CustomText style={styles.OfcRewardsStakeText}>{'OFP'}</CustomText>
        </CustomView>
      }

      {(statusConfig.showDropDown || isTourneyRefund) ? (
        <TransactionStatusBreakup data={statusConfig} transaction={transaction} />
      ) : null}

      {(transaction.tournament &&
        (transaction.transType === 'win' || transaction.transType === TransactionType.TOURNEY_WIN_REFUND)) &&
        (Number(transaction.tournamentRank) > 0 && Number(transaction.tournamentRank) < 4) &&
        <>
          <TournamentRankBadge rank={Number(transaction.tournamentRank)} />
          {<CustomView style={styles.ConfettiLottieContainer}>
            <CustomLottieView source={Lotties.ConfettiLottie} style={styles.ConfettiLottie} autoPlay={true} loop={false} />
          </CustomView>}
        </>
      }

      {isReward && <RewardShimmer />}

    </CustomTouchableOpacity>
  )
})
