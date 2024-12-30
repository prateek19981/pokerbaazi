import React from 'react'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'

import { makeStyles } from './pt-completed-target-item.styles'
import { useTheme } from '@theme'
import { getImage } from '@assets'
import { ViewStyle } from 'react-native'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@services'
import { useNavigation } from '@react-navigation/native'
interface PtCompletedTargetItemType {
  gameTypes: [{
    minigameTypeId: number
    minigameTypeName: string
  }]
  stakes: string
  ofpPoints: string
  gameFormat: string
  targetId: string
  targetName: string
  totalPrize: {
    ticketAmount: number
    cashback: number
  }
  isWithdrawStreakEnabled: boolean
  fromDate: string
  toDate: string
  creationDate: string
  claimableRewardCount: number
  isMulticlaimable: boolean
  totalEarnedPrize: {
    ticketAmount: number
    cashback: number
  }
  cancelledDate?: string
  completedDate?: string
}

type PersonalisedTargetSummaryActiveTargetProps = {
  targetData?: PtCompletedTargetItemType
  containerStyle?: ViewStyle
}

export const PTCompletedTargetItem = (props: PersonalisedTargetSummaryActiveTargetProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()

  const { targetData, containerStyle } = props

  const {
    targetId,
    totalPrize,
    toDate,
    isMulticlaimable,
    totalEarnedPrize,
    cancelledDate,
    completedDate
  } = targetData || {}

  const navigateToPersonalisedTargetDetails = () => {
    navigation.navigate('PersonalisedTargetDetailsV2', { targetId })
  }

  const cashbackRow = (): React.JSX.Element => (
    <CustomView style={styles.CashbackContainer}>
      <CustomView style={styles.MoneyIconContainer}>
        <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
      </CustomView>
      <CustomView style={styles.CashbackValueContainer}>
        <CustomText style={styles.CashbackValueText}>
          <CustomText style={styles.CashbackValue}>{'₹'}{totalEarnedPrize?.cashback ? addCommasToNumber(totalEarnedPrize.cashback) : '0'}</CustomText>
        </CustomText>
        <CustomText style={styles.CashbackText}>{'Cashback'}</CustomText>
      </CustomView>
    </CustomView>
  )

  const ticketRow = (): React.JSX.Element => (
    <CustomView style={styles.TicketContainer}>
      <CustomView style={styles.TicketIconContainer}>
        <CustomImage style={styles.TicketIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
      </CustomView>
      <CustomView style={styles.CashbackValueContainer}>
        <CustomText style={styles.TicketValueText}>
          <CustomText style={styles.CashbackValue}>{'₹'}{totalEarnedPrize?.ticketAmount ? convertNumberToCommasKLC(totalEarnedPrize.ticketAmount) : '0'}{' worth'}</CustomText>
        </CustomText>
        <CustomText style={styles.CashbackText}>{'Tickets'}</CustomText>
      </CustomView>
    </CustomView>
  )

  return (
    <CustomTouchableOpacity style={[styles.ItemContainer, containerStyle]} onPress={navigateToPersonalisedTargetDetails}>
      <CustomView style={styles.TopItemContainer}>
        <CustomView style={styles.RowCenter}>
          <CustomText style={styles.PlayText}>{'You Earned'}</CustomText>
          {(!!totalEarnedPrize?.cashback || !!totalEarnedPrize?.ticketAmount) && !(!!totalEarnedPrize?.cashback && !!totalEarnedPrize?.ticketAmount) && (
            <CustomView style={styles.MarginLeft16}>
              {!!totalEarnedPrize?.cashback && cashbackRow()}
              {!!totalEarnedPrize?.ticketAmount && ticketRow()}
            </CustomView>
          )}
        </CustomView>
        <CustomView style={styles.RowCenter}>
          {((!!totalEarnedPrize?.cashback && !!totalEarnedPrize?.ticketAmount) || (!totalEarnedPrize?.cashback && !totalEarnedPrize?.ticketAmount)) && cashbackRow()}
          <CustomView style={styles.EmptyGap} />
          {((!!totalEarnedPrize?.cashback && !!totalEarnedPrize?.ticketAmount) || (!totalEarnedPrize?.ticketAmount && !totalEarnedPrize?.cashback)) && ticketRow()}
        </CustomView>
        <CustomView style={styles.DividerContainer}>
          <CustomView style={styles.DashedDivider} />
        </CustomView>
        <CustomView style={styles.RowCenter}>
          <CustomView>
            {!!totalPrize?.cashback && <CustomView style={styles.RowCenter}>
              <CustomView style={styles.IconContainer}>
                <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_inactive_icon')} resizeMode={'contain'} />
              </CustomView>
              <CustomText style={styles.CashMoneyText}>{'Earn ₹'}{totalPrize?.cashback}
                {isMulticlaimable ? ' or above' : ''}
              </CustomText>
            </CustomView>}
            {!!totalPrize?.ticketAmount && <CustomView style={styles.TicketPrizeContainer}>
              <CustomView style={styles.IconContainer}>
                <CustomImage style={styles.TicketIcon} source={getImage('image_ticket_inactive_icon')} resizeMode={'contain'} />
              </CustomView>
              <CustomText style={styles.TicketPrizeText}>{'Win ₹'}{totalPrize?.ticketAmount}
                {isMulticlaimable ? ' or above' : ''}
                {' worth of Tickets'}
              </CustomText>
            </CustomView>}
          </CustomView>
          <CustomView style={styles.Flex1} />
          <Icon name={'table-arrow-up'} size={14} color={colors.palette.black212} style={styles.RightIcon} />
        </CustomView>
      </CustomView>
      <CustomView style={styles.EndTimeContainer}>
        <CustomView style={styles.RowCenter}>
          <CustomImage style={styles.ClockIcon} source={getImage('image_clock_icon')} resizeMode={'contain'} />
          <CustomText style={styles.ExpiredOnText}>
            {cancelledDate ? 'Cancelled on ' : completedDate ? 'Completed on ' : 'Expired on '}
            <CustomText style={styles.ExpiryTimeText}>{getFormattedDate(cancelledDate ? cancelledDate : completedDate ? completedDate : toDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
          </CustomText>
        </CustomView>
        {!!cancelledDate && <CustomText style={styles.ExpiredOnText}>
          {'For more details connect with player relations'}
        </CustomText>}
      </CustomView>
    </CustomTouchableOpacity>
  )
}
