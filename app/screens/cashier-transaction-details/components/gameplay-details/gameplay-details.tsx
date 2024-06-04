import {
  CardView,
  CashierTransactionGameplayListItem,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  GameplayListItemHeader,
  Icon,
} from '@components'
import { useTheme } from '@theme'
import { DATE_FORMAT, TRACK_EVENTS, addCommasToNumber, getFormattedDate, trackEventCleverTap } from '@utils'
import React, { useState } from 'react'
import { makeStyles } from './gameplay-details.styles'
import { useStores } from '@models'
import { TransactionId } from '../transaction-id'

export const GameplayDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const rootStore = useStores()

  const { transaction, transactionDetails, onReportIssues, navigateToHandHistory } = props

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
          index < displayTillIndex - 1 && index !== transactionDetails.transactions.length - 1 && styles.StacksItemSeparator,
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
            <CustomText style={styles.TransactionTimeText}>
              {item.date_time ? getFormattedDate(item.date_time, DATE_FORMAT.MMM_DD_H_MM_A) : ''}
            </CustomText>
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
    <CustomView style={styles.Container}>
      <CustomScrollView>
        <GameplayListItemHeader transaction={transaction} />
        <CashierTransactionGameplayListItem transaction={transactionDetails} containerStyle={styles.GamePlayListItemContainer} />
        <CustomView>
          <CustomView style={styles.GameplayStacksResetContainer}>
            <CustomView style={styles.GameplayStacksResetHeading}>
              <CustomText style={styles.GameplayStacksResetHeadingText}>{`In-Game Transactions (${
                transactionDetails.transactions?.length || 0
              })`}</CustomText>
            </CustomView>
            {transactionDetails.transactions?.map(GameplayStacksItem)}
          </CustomView>
          <CustomView style={styles.GameplayTransactionsSeparator} />
        </CustomView>
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
      {transactionDetails.showHandHistory && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToHandHistory}>
              <CustomText style={styles.RepeatText}>{'View Hand History'}</CustomText>
            </CustomTouchableOpacity>
          }
        </CardView>
      )}
    </CustomView>
  )
}
