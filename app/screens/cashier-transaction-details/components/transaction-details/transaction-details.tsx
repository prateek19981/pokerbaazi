import { BONUS_REWARD_SUB_TYPES, PRIZE_TYPES, TOURNAMENT_BUY_IN_KEYS, TransactionStatus, TransactionSubType, TransactionType, TransactionsConfig, isTransactionFailed, isTransactionSuccess } from '@constants'
import { DATE_FORMAT, getFormattedDate } from '@utils'
import React from 'react'
import { BonusRewardDetails } from '../bonus-reward-details'
import { CashbackDetails } from '../cashback-details'
import { DefaultTransactionDetails } from '../default-transaction-details'
import { DepositDetails } from '../deposit-details'
import { GameplayDetails } from '../gameplay-details'
import { LeaderboardDetails } from '../leaderboard-details'
import { OfcRewardDetails } from '../ofc-reward-details'
import { PersonalisedTargetDetails } from '../personalised-target-details'
import { TourneyDetails } from '../tourney-details'
import { WithdrawDetails } from '../withdraw-details'
import { AicRakebackDetail } from '../aic-rakeback-detail/aic-rakeback-detail'
import { AicDetails } from '../aic-details'

export const TransactionDetails = (props) => {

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

  const addIndianLocaleToNumber = (number: number) => number.toLocaleString('en-In')

  const availableBalance = addIndianLocaleToNumber(transactionDetails?.balance)
  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION
  const isTypeLeaderboard = transactionType === TransactionType.LEADERBOARD || transactionDetails.subTypeKey === TransactionType.LEADERBOARD
  const isTypeGameplay = transactionType === TransactionType.GAMEPLAY
  const isSubTypeWithdrawFeeRefund = transactionDetails.subTypeKey === TransactionSubType.WITHDRAW_FEE_REFUND
  const isTypePersonalisedTarget =
    transactionDetails.subTypeKey === TransactionType.PERSONALISED_TARGET || transactionType === TransactionType.PERSONALISED_TARGET

  const showCashBreakup =
    (statusConfig.showCashBreakup || transactionDetails.subTypeKey === TransactionType.CASHBACK) &&
    (transactionDetails.coinsMade || transactionDetails.adjustedCashBack || transactionDetails.lbWinnings || transactionDetails.cashBack || !!transactionDetails.rafType)
  const isTourneyRefund =
    transactionType === TransactionType.TOURNEY_WIN_REFUND || transactionDetails.subTypeKey === TransactionType.TOURNEY_WIN_REFUND
  const isTournamentBuyIn = isTourneyRefund && TOURNAMENT_BUY_IN_KEYS.find((value) => transaction.transType === value) !== undefined
  const isWithdrawReverted = status === TransactionStatus.REVERTED
  const isTypeOfc = !isTypeGameplay && transaction.subTypeKey === 'ofc'
  const isAicRakeback = transactionDetails.subTypeKey === BONUS_REWARD_SUB_TYPES.AIC_RAKEBACK

  const getCashierTransactionListItemData = () => {
    const title = transactionDetails.subType || transaction.subType
    const time = getFormattedDate(transaction.date, DATE_FORMAT.DD_MMM_H_MM_A)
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
                  : (TransactionsConfig[transactionType]?.amountType || '')
            : ''
    const amountSubText =
      isTransactionSuccess(status) || status === TransactionStatus.REVERTED
        ? `${isReward ? 'Total Reward' : 'Closing Bal.'} ₹${availableBalance}`
        : ''
    return { title, time, amountText, amountSubText, amountType, isReward }
  }

  const cashierTransactionListItemData = getCashierTransactionListItemData()

  const commonProps = {
    transaction,
    transactionType,
    transactionDetails,
    statusConfig,
    cashierTransactionListItemData,
    status,
    onReportIssues
  }

  if (transactionType === TransactionType.DEPOSIT) {
    return <DepositDetails {...commonProps} ticketRedirection={ticketRedirection} downloadingInvoice={downloadingInvoice} downloadInvoice={downloadInvoice} onRepeatDeposit={onRepeatDeposit} repeatDepositLoading={repeatDepositLoading} />
  } else if (transactionType === TransactionType.WITHDRAWALS) {
    return <WithdrawDetails {...commonProps} instantWithdrawMessages={instantWithdrawMessages} onRevert={onRevert} />
  } else if (isTypeOfc) {
    return <OfcRewardDetails {...commonProps} />
  } else if (isTypeLeaderboard) {
    return <LeaderboardDetails {...commonProps} navigateToLeaderboard={navigateToLeaderboard} isCtaButtonLoading={isCtaButtonLoading} />
  } else if (isTourneyRefund) {
    return <TourneyDetails {...commonProps} navigateToTournament={navigateToTournament} />
  } else if (isAicRakeback){
    return <AicRakebackDetail {...commonProps}/>
  } else if (transactionType === TransactionType.BONUS || transactionType === TransactionType.REWARDS) {
    return <BonusRewardDetails {...commonProps} />
  } else if (showCashBreakup) {
    return <CashbackDetails {...commonProps} />
  } else if (isTypePersonalisedTarget) {
    return <PersonalisedTargetDetails {...commonProps} navigateToPersonalisedTarget={navigateToPersonalisedTarget} />
  } else if (isTypeGameplay) {
    return <GameplayDetails {...commonProps} navigateToHandHistory={navigateToHandHistory} />
  }
  else if (transactionType === TransactionType.AIC){
    return <AicDetails {...commonProps} />
  }
  else {
    return <DefaultTransactionDetails {...commonProps} />
  }
}
