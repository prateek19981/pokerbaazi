import { DATE_FORMAT, TRACK_EVENTS, getFormattedDate, trackEventCleverTap } from '@utils'
import React, { useCallback, useMemo } from 'react'
import { LeaderboardListItem } from '../leaderboad-list-item'
import { BONUS_REWARD_SUB_TYPES, FEE_SAVED_REASON, PRIZE_TYPES, TOURNAMENT_BUY_IN_KEYS, TransactionStatus, TransactionSubType, TransactionType, TransactionsConfig, WithdrawalType, getTransactionStatusConfig, isTransactionFailed, isTransactionSuccess } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView } from '@components'
import { TournamentListItem } from '../tournament-list-item'
import { useTheme } from '@theme'
import { makeStyles } from './transaction-list-item.styles'
import { TransactionStatusBreakup } from '../transaction-status-breakup/transaction-status-breakup'
import { RewardShimmer } from '../reward-shimmer'
import { DefaultListItem } from '../default-list-item'
import { GameplayListItem } from '../gameplay-list-item'
import { DepositListItem } from '../deposit-list-item'
import { WithdrawListItem } from '../withdraw-list-item'
import { OfpListItem } from '../ofp-list-item'
import { getImage, SVGS } from '@assets'

export const TransactionIconConfig = {
  [TransactionSubType.DEPOSIT]: {
    [TransactionStatus.PENDING]: SVGS.DepositInProgress,
    [TransactionStatus.SUCCESS]: SVGS.DepositSuccessIcon,
    [TransactionStatus.FAILED]: SVGS.DepositFailed
  },
  [TransactionSubType.WITHDRAW]: {
    [TransactionStatus.PENDING]: SVGS.DepositInProgress,
    [TransactionStatus.SUCCESS]: SVGS.WithdrawSuccess,
    [TransactionStatus.FAILED]: SVGS.DepositFailed,
    [TransactionStatus.REVERTED]: SVGS.WithdrawReverted
  },
  [TransactionSubType.WITHDRAW_FEE_REFUND]: {
    [TransactionStatus.SUCCESS]: SVGS.WithdrawFeeRefund
  }
}

interface TransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  onRevertPress: FunctionType
  showWithdrawRevertedAnimation: boolean
  setShowWithdrawRevertedAnimationId: FunctionType
  refreshTransactionListWithoutLoading: FunctionType
  instantWithdrawMessages: ObjectType
}

export const TransactionListItem = observer((props: TransactionListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction, transactionType, onRevertPress, showWithdrawRevertedAnimation, setShowWithdrawRevertedAnimationId, refreshTransactionListWithoutLoading, instantWithdrawMessages } = props

  const rootStore = useStores()
  const navigation = useNavigation()

  const addIndianLocaleToNumber = (number: number) => number.toLocaleString('en-In')

  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status, transaction.transType || transaction.creditedAs)
  const status = transaction.status?.trim().toUpperCase().replaceAll(/[ -]/g, '_')

  const { cashierConfig } = rootStore.AppStaticConfigStore
  const isNewWithdrawApi = cashierConfig.isNewWithdrawApi

  const { processingFee = 0 } = transaction || {}
  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION
  const isSubTypeDeposit = transactionType === TransactionType.DEPOSIT
  const isSubTypeWithdraw = transaction.subTypeKey === TransactionSubType.WITHDRAW
  const isTypeLeaderboard = transactionType === TransactionType.LEADERBOARD || transaction.subTypeKey === TransactionType.LEADERBOARD
  const isTypeGameplay = transactionType === TransactionType.GAMEPLAY
  const isSubTypeWithdrawFeeRefund = transaction.subTypeKey === TransactionSubType.WITHDRAW_FEE_REFUND
  const isDeposit = transactionType === TransactionType.DEPOSIT
  const isTourneyRefund = transactionType === TransactionType.TOURNEY_WIN_REFUND || transaction.subTypeKey === TransactionType.TOURNEY_WIN_REFUND
  const isTourneyRefundWithGst = (isTourneyRefund && transaction.subTypeKey === TransactionSubType.WINNINGS && processingFee)
  const isTournamentBuyIn = isTourneyRefund && TOURNAMENT_BUY_IN_KEYS.find((value) => transaction.transType === value) !== undefined
  const isTypeOfc = !isTypeGameplay && transaction.subTypeKey === 'ofc'
  const isAicRakeback = transaction.subTypeKey === BONUS_REWARD_SUB_TYPES.AIC_RAKEBACK

  const isAicWIthdrawOrTournyCard = (transaction.feeSavedReason === FEE_SAVED_REASON.AIC && !isTransactionFailed(status)) && status != TransactionStatus.REVERTED  || !!transaction.buyInSaved

  const amount = isTourneyRefundWithGst ? transaction.winningAmount : (transaction.netCashBack || transaction.amount)
  const availableBalance = addIndianLocaleToNumber(transaction.balance)
  const hasBoughtAicMembership = transactionType === TransactionType.AIC

  const cashierTransactionListItemData = useMemo(() => {
    const title = transaction.subType
    const time = getFormattedDate(transaction.date, DATE_FORMAT.DD_MMM_H_MM_A)
    const amountText = addIndianLocaleToNumber(amount)
    const amountType = transaction.amountType === 'debit' ? '-' : transaction.amountType === 'credit' ? '+' : Number(amount) > 0 ? (isTransactionFailed(status) ? '' : ((isTournamentBuyIn) ? '-' : isSubTypeWithdrawFeeRefund ? '+' : TransactionsConfig[transactionType]?.amountType || '')) : ''
    const amountSubText = isDeposit ? (transaction.gatewayFeeRate ? `${transaction.gatewayFeeRate}% Processing fee` : '') : (isTransactionSuccess(status) || status === TransactionStatus.REVERTED ? hasBoughtAicMembership ? '' : `${isReward ? 'Total Reward' : 'Closing Bal.'} ₹${availableBalance}` : '')
    return { title, time, amountText, amountSubText, amountType, isReward }
  }, [transaction, transactionType])

  const getEventData = () => {
    let customData = null
    let eventName = ''
    if (transactionType === TransactionType.DEPOSIT) {
      eventName = TRACK_EVENTS.DEPOSIT_CARD_CLICKED
      customData = {
        amount,
        processing_fee: +((amount * transaction.gatewayFeeRate) / 100).toFixed(2) || 0
      }
    } else if (transactionType === TransactionType.WITHDRAWALS) {
      eventName = TRACK_EVENTS.WITHDRAWAL_CARD_CLICKED
      customData = {
        amount,
        processing_fee: transaction.feeDeducted || 0,
        tds: transaction.tdsDeducted || 0,
        mode: transaction.paidMode || ''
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
        list_type: transaction?.txnType || ''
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
        list_type: transaction?.txnType || ''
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
      onRevert: () => onRevertPress(false)
    })
  }, [transaction, transactionType, statusConfig, status, amount])

  const commonProps = {
    transaction,
    transactionType,
    refreshTransactionListWithoutLoading,
    cashierTransactionListItemData,
    status
  }

  const renderListItem = () => {
    if (transactionType === TransactionType.DEPOSIT || hasBoughtAicMembership) {
      return <DepositListItem {...commonProps} hasBoughtAicMembership={hasBoughtAicMembership} />
    } else if (transactionType === TransactionType.WITHDRAWALS) {
      return <WithdrawListItem {...commonProps} onRevertPress={onRevertPress} showWithdrawRevertedAnimation={showWithdrawRevertedAnimation} setShowWithdrawRevertedAnimationId={setShowWithdrawRevertedAnimationId} instantWithdrawMessages={instantWithdrawMessages} isNewWithdrawApi={isNewWithdrawApi} />
    } else if (isTypeOfc) {
      return <OfpListItem {...commonProps} />
    } else if (isTypeLeaderboard) {
      return <LeaderboardListItem {...commonProps} />
    } else if (isTourneyRefund) {
      return <TournamentListItem {...commonProps} />
    } else if (isTypeGameplay) {
      return <GameplayListItem {...commonProps} />
    } else {
      return <DefaultListItem {...commonProps} />
    }
  }

  const depositCode = isSubTypeDeposit && !isTransactionFailed(status) && transaction.depositCode
  const isInstantWithdraw = transaction.withdrawType === WithdrawalType.INSTANT

  const WrapperComponent = isAicWIthdrawOrTournyCard ? CustomLinearGradient : hasBoughtAicMembership ? CustomLinearGradient : CustomView

  const GradientColors = hasBoughtAicMembership ? [colors.palette.whiteCF9, colors.palette.whiteCF9] : [colors.palette.brown46, colors.palette.brown184]
  return (

    <CustomTouchableOpacity
      onPress={navigateToTransactionDetails}
      testID={`${transactionType + transaction.transId}`}
    >
      <WrapperComponent colors={GradientColors} style={[styles.Container, (!!depositCode || isInstantWithdraw) && styles.PaddingGap, (isTypeLeaderboard || isTypeOfc) && styles.GameBadgeMargin, (isReward || isAicRakeback) && styles.RewardContainer]} start={{ x: 0.0, y: 0.0 }}
        end={{ x: 1, y: 0 }}
        locations={[0.0986, 0.9821]}
        useAngle={true}
        angle={101}
      >
        {renderListItem()}
        {hasBoughtAicMembership && (<CustomImage source={getImage('image_aic_lines_down')} resizeMode='contain' style={styles.AicLinesBgDeposit}/>)}

        {(statusConfig.showDropDown || isTourneyRefund)
          ? (
            <TransactionStatusBreakup data={statusConfig} transaction={transaction} isAicTourny={!!transaction.buyInSaved}/>
          )
          : null}

        {isReward && <RewardShimmer />}
        {(isAicWIthdrawOrTournyCard || isAicRakeback) && <CustomImage source={getImage('image_aic_lines_down')} style={[styles.AicLinesBg, isAicRakeback && styles.AicRakebackBg]} resizeMode={'stretch'} />}
      </WrapperComponent>
    </CustomTouchableOpacity >

  )
})
