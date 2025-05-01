import { CustomLinearGradient, CustomText, CustomView } from '@components'
import { ActionHistoryListType } from '@constants'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { DefaultListItem } from '../default-list-item'
import { makeStyles } from './action-history-list-item.styles'

interface ActionHistoryListItemProps {
  transaction: any
  transactionType: ActionHistoryListType
}

export const ActionHistoryListItem = observer((props: ActionHistoryListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction, transactionType } = props

  const { type, tournamentName, totalWithdrawlAmount, activated, amount, rakebackAmount, powerUpRakeback, boostedRakeback } = transaction

  const commonProps = {
    transaction,
    transactionType
  }

  const bottomInfo = amount > 0
    ? (type === ActionHistoryListType.DISCOUNTED_TICKETS
      ? { title: 'Amount Saved', value: amount }
      : type === ActionHistoryListType.WITHDRAWAL
        ? { title: 'Fee Saved', value: amount }
        : null)
    : (type === ActionHistoryListType.POWER_UP && !activated && boostedRakeback > 0)
      ? { title: 'Boosted Cashback', value: boostedRakeback }
      : null

  const renderListItem = () => <DefaultListItem {...commonProps} />

  return (
    <CustomView style={styles.Container}>
      <CustomLinearGradient
        colors={['#FFF', '#F7ECDA']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 1.5, y: 0.5 }}
        // useAngle={true}
        // angle={102}
        style={[styles.LinearGradient, !bottomInfo && styles.BottomRadius]}
        testID={`${transactionType + transaction.transId}`}
      >
        {renderListItem()}
        {!!tournamentName && <CustomView style={styles.TournamentNameContainer}>
          <CustomText style={styles.TournamentNameText}>{'Tournament name '}
            <CustomText style={styles.MediumText}>{tournamentName}</CustomText>
          </CustomText>
        </CustomView>}
        {!!totalWithdrawlAmount && <CustomView style={styles.WithdrawAmountContainer}>
          <CustomText style={styles.WithdrawAmountText}>{'Total Withdrawal Amount'}</CustomText>
          <CustomText style={styles.WithdrawAmountValue}>{'₹'}{totalWithdrawlAmount}</CustomText>
        </CustomView>}
        {type === ActionHistoryListType.RAKEBACK && <CustomView style={styles.RakebackContainer}>
          <CustomView style={styles.DividerContainer}>
            <CustomView style={styles.DashedDivider} />
          </CustomView>
          <CustomView style={styles.RakebackDetailsRow}>
            <CustomText style={styles.TotalCashbackText}>{'Total cashback Credited'}</CustomText>
            <CustomText style={styles.AmountText}>{'₹'}{amount}</CustomText>
          </CustomView>
          <CustomView style={styles.RakebackDetailsRow}>
            <CustomText style={styles.WithdrawAmountText}>{'Standard Cashback'}</CustomText>
            <CustomText style={styles.AmountTextValue}>{'₹'}{rakebackAmount}</CustomText>
          </CustomView>
          <CustomView style={styles.RakebackDetailsRow}>
            <CustomText style={styles.WithdrawAmountText}>{'Boosted Cashback'}</CustomText>
            <CustomText style={styles.AmountTextValue}>{'₹'}{powerUpRakeback > 0 ? powerUpRakeback : 0 }</CustomText>
          </CustomView>
        </CustomView>}
      </CustomLinearGradient>
      {!!bottomInfo && <CustomView style={styles.BottomInfoContainer}>
        <CustomText style={styles.BottomAmountText}>{bottomInfo.title}</CustomText>
        <CustomText style={styles.BottomAmountValue}>{'₹'}{bottomInfo.value}</CustomText>
      </CustomView>}
    </CustomView>
  )
})
