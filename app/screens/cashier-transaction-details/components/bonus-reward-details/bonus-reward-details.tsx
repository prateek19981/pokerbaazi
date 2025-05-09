import { CashierTransactionListItem, CustomScrollView, CustomText, CustomView, GameplayListItemHeader } from '@components'
import { BONUS_REWARD_SUB_TYPES, PRIZE_TYPES, TransactionType } from '@constants'
import { useTheme } from '@theme'
import { addCommasToNumber } from '@utils'
import React from 'react'
import { makeStyles } from './bonus-reward-details.styles'
import { TransactionId } from '../transaction-id'

export const BonusRewardDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, transaction, transactionType, cashierTransactionListItemData, onReportIssues } = props

  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION
  const subTypeKey = transactionDetails.subTypeKey || transactionType
  const source = transaction.bonusSource || transactionDetails.subType
  const depositAmount = transactionDetails.depositAmount
  const { userName, bonusPercentage, rafType } = transactionDetails
  const isInstantSplash = transaction?.transType === BONUS_REWARD_SUB_TYPES.SPLASH_PAYOUT

  const getDetails = () => {
    if (subTypeKey === BONUS_REWARD_SUB_TYPES.PERSONAL) {
      return { title: 'Target name', value: source }
    } else if (subTypeKey === BONUS_REWARD_SUB_TYPES.MISSION) {
      return { title: 'Mission name', value: source }
    } else if (subTypeKey === BONUS_REWARD_SUB_TYPES.DEPOSIT && transactionType !== TransactionType.DEPOSIT) {
      return {
        title: 'Applied Promo code',
        value: source,
        extra: { title: 'Deposited amount', value: '\u20B9' + addCommasToNumber(depositAmount) }
      }
    }
    return null
  }

  const details = getDetails()

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        {isInstantSplash && <GameplayListItemHeader transaction={transaction} />}
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          amountType={cashierTransactionListItemData.amountType}
          detailContainerStyle={isInstantSplash ? styles.DetailContainerStyle : null}
        />
        {!!rafType && !!bonusPercentage && <>
          <CustomView style={[styles.BonusRewardDetailsContainer, styles.BonusRewardDetails]}>
            <CustomText style={styles.RAFDetails}>{transactionType === TransactionType.BONUS ? 'Bonus' : 'Reward'}{rafType === 'weekly' ? ' received at __BONUS_PERCENTAGE__% reward criteria from @__USER_NAME__ last week\'s gameplay'.replace('__BONUS_PERCENTAGE__', bonusPercentage).replace('__USER_NAME__', userName) : ' received at __BONUS_PERCENTAGE__% reward criteria'.replace('__BONUS_PERCENTAGE__', bonusPercentage)}</CustomText>
          </CustomView>
          <CustomView style={styles.Separator} />
        </>}
        {!!details && (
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
        )}
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
    </CustomView>
  )
}
