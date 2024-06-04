import { SVGS } from '@assets'
import { CardView, CashierTransactionListItem, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { PRIZE_TYPES } from '@constants'
import { useTheme } from '@theme'
import { DATE_FORMAT, convertNumberToCommasKLC, getFormattedDate } from '@utils'
import React from 'react'
import { makeStyles } from './leaderboard-details.styles'
import { TransactionId } from '../transaction-id'
import { ActivityIndicator } from 'react-native'

export const LeaderboardDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, transaction, cashierTransactionListItemData, onReportIssues, navigateToLeaderboard, isCtaButtonLoading } = props

  const isReward = transaction.prizeType === PRIZE_TYPES.COMMISSION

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

  const leaderboardDetails = getLeaderboardDetails()

  const leaderboardStartDate = new Date(transaction.leaderboardStartTime)
  leaderboardStartDate.setMonth(leaderboardStartDate.getMonth() + 6)

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        <CustomView style={styles.LBDateContainer}>
          <CustomView style={styles.LBClockIcon}>
            <Icon name={'stopwatch'} color={colors.palette.blue67} size={16} />
          </CustomView>
          <CustomText style={styles.LBDateText}>{leaderboardTime}</CustomText>
        </CustomView>
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          amountType={cashierTransactionListItemData.amountType}
          leaderboardDetails={leaderboardDetails}
        />
        <CustomView style={styles.LeaderBoardDetailsContainer}>
          <CustomView style={styles.TourneyItemsContainer}>
            <CustomView style={[styles.TourneyItems, styles.PrizePool]}>
              <SVGS.Coins style={styles.LBCoinsIcon} />
              <CustomText style={styles.TourneyDetailsValue}>{transactionDetails.myCoins}</CustomText>
              <CustomText style={styles.TourneyDetailsSubHeading}>{'My Coins'}</CustomText>
            </CustomView>
            <CustomView style={styles.TourneyItemsGap} />
            <CustomView style={[styles.TourneyItems, styles.MyRank]}>
              <SVGS.Rank style={styles.TourneyItemsIcon} />
              <CustomText style={styles.TourneyDetailsValue}>#{transactionDetails.rank}</CustomText>
              <CustomText style={styles.TourneyDetailsSubHeading}>{'My Rank'}</CustomText>
            </CustomView>
            <CustomView style={styles.TourneyItemsGap} />
            <CustomView style={[styles.TourneyItems, styles.MyWinnings]}>
              <SVGS.Money style={styles.LBMoneyIcon} />
              <CustomText style={styles.TourneyDetailsValue}>₹{transactionDetails.amount}</CustomText>
              <CustomText style={styles.TourneyDetailsSubHeading}>{isReward ? 'My Rewards' : 'My Winnings'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.LBSubDetailsContainer}>
            <CustomView style={[styles.LBSubItems, styles.TotalEntries]}>
              <SVGS.IcPlayer />
              <CustomView style={styles.LBSubItemDetails}>
                <CustomText style={styles.TourneyDetailsValue}>{transactionDetails.totalPlayers}</CustomText>
                <CustomText style={styles.TourneyDetailsSubHeading}>{'Total Players'}</CustomText>
              </CustomView>
            </CustomView>
            <CustomView style={styles.TourneyItemsGap} />
            <CustomView style={[styles.LBSubItems, styles.PrizePool]}>
              <SVGS.Trophy />
              <CustomView style={styles.LBSubItemDetails}>
                <CustomText style={styles.TourneyDetailsValue}>₹{convertNumberToCommasKLC(transactionDetails.prizePool)}</CustomText>
                <CustomText style={styles.TourneyDetailsSubHeading}>{'Prize Pool'}</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
      {!!transactionDetails.leaderboardId && leaderboardStartDate.getTime() > Date.now() && (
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
    </CustomView>
  )
}
