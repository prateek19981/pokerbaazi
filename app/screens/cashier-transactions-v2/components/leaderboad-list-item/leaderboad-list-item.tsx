import { CashierTransactionListItem, CustomImage, CustomText, CustomTouchableOpacity, CustomView, GameTypeBadge, Icon } from '@components'
import { PRIZE_TYPES, TransactionType } from '@constants'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './leaderboard-list-item.styles'

import { getImage } from '@assets'
import {
  DATE_FORMAT,
  Device,
  getFormattedDate
} from '@utils'

interface LeaderboardTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
}

const getLeaderboardTime = (startTime, endTime) => {
  let time = ''
  startTime = new Date(startTime)
  endTime = new Date(endTime)
  if (startTime.getDate() !== endTime.getDate()) {
    time = getFormattedDate(startTime, DATE_FORMAT.MMM_DD_H_MM_A) + ' -\n' + getFormattedDate(endTime, DATE_FORMAT.MMM_DD_H_MM_A)
  } else {
    time = getFormattedDate(startTime, DATE_FORMAT.DD_MMM_YYYY) + ' (' + getFormattedDate(startTime, DATE_FORMAT.h_mm_A) + ' - ' + (Device.screenWidth < 360 ? '\n' : '') + getFormattedDate(endTime, DATE_FORMAT.h_mm_A) + ')'
  }
  return time
}
const LeaderBoardTransactionItem = React.memo((props: { transaction }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction } = props

  const hideForPostNpc = !(transaction?.leaderboardBlinds || []).length && !transaction.stakesGroup
  if (hideForPostNpc) return <CustomView style={styles.LBItemContainerPT} />

  return (
    <CustomView>
      <CustomView style={styles.LBItemContainer}>
        <GameTypeBadge gameId={transaction.miniGameTypeIds?.[0]} styles={styles} miniGameTypeIds={transaction.miniGameTypeIds} />
        <CustomView style={styles.JustifyRight}>
          <CustomView style={styles.RowCenter}>
            <CustomImage source={getImage('blinds_icon')} style={styles.LBBlindsIcon} />
            <CustomText style={styles.LBTitle}>
              {transaction.stakesGroup} ({transaction.leaderboardBlinds?.join(', ')})
            </CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
        ------------------------------------------------------------------------------------------------------------------------------
      </CustomText>
    </CustomView>
  )
})

export const LeaderboardListItem = React.memo((props: LeaderboardTransactionListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction, cashierTransactionListItemData } = props

  return (
    <>
      <LeaderBoardTransactionItem transaction={transaction} />

      <CashierTransactionListItem
        title={cashierTransactionListItemData.title}
        transactionTime={cashierTransactionListItemData.time}
        amountText={cashierTransactionListItemData.amountText}
        amountSubText={cashierTransactionListItemData.amountSubText}
        containerStyle={ styles.MarginTopLeaderboard}
        amountType={cashierTransactionListItemData.amountType}
        isReward={cashierTransactionListItemData.isReward}
      />
      <CustomView style={styles.TimeContainer}>
        <CustomView style={styles.StopWatchIconContainer}>
          <Icon name={'stopwatch'} size={16} />
        </CustomView>
        <CustomText style={styles.LBStaticText}>{'Leaderboard timing '}</CustomText>
        <CustomText style={styles.LBDate}>{getLeaderboardTime(transaction.leaderboardStartTime, transaction.leaderboardEndTime)}</CustomText>
      </CustomView>
    </>
  )
})
