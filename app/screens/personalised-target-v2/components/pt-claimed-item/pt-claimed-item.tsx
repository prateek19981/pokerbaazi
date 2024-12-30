import React from 'react'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'

import { makeStyles } from './pt-claimed-item.styles'
import { useTheme } from '@theme'
import { getImage } from '@assets'

type PTClaimedItemProps = {
  date: string
  coinsMade?: number
  handsPlayed?: number
  cashbackEarned?: number
  ticketsEarned?: Array<PTPrizeType>
  claimCount: number
  openAllTicketsModal?: FunctionType
}

export const PTClaimedItem = (props: PTClaimedItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { date, coinsMade, handsPlayed, cashbackEarned, ticketsEarned, claimCount, openAllTicketsModal } = props || {}

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomView style={styles.TopItemContainer}>
        {!!cashbackEarned && (
          <CustomView style={styles.RowCenter}>
            <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
            <CustomText style={styles.CashbackText}>
              <CustomText>{`₹${cashbackEarned}`}</CustomText>
              {' Cashback'}
            </CustomText>
          </CustomView>
        )}
        {!!ticketsEarned?.length && (
          <CustomView style={styles.TicketContainer}>
            <CustomImage style={styles.TicketsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
            <CustomText style={styles.CashbackText}>{ticketsEarned[0].tournamentName}</CustomText>
            {ticketsEarned.length > 1 && <CustomTouchableOpacity style={styles.MoreButton} onPress={() => openAllTicketsModal?.(ticketsEarned)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <CustomText style={styles.MoreCountText}>{`+${ticketsEarned.length - 1} `}</CustomText>
              <CustomText style={styles.MoreText}>{'more'}</CustomText>
            </CustomTouchableOpacity>}
          </CustomView>
        )}

        <CustomView style={styles.DividerContainer}>
          <CustomView style={styles.DashedDivider} />
        </CustomView>
        <CustomView style={styles.RowFlexEnd}>
          <CustomView style={styles.RowCenter}>
            {!!coinsMade && (
              <>
                <CustomImage style={styles.CoinsIcon} source={getImage('coin_balance')} resizeMode={'contain'} />
                <CustomText style={styles.ClaimWithText}>{` ${coinsMade}`}</CustomText>
              </>
            )}
            {!!handsPlayed && !!coinsMade && <CustomText style={styles.ClaimWithText}>{' + '}</CustomText>}
            {!!handsPlayed && (
              <>
                <CustomImage style={styles.HandsIcon} source={getImage('image_hands_icon')} resizeMode={'contain'} />
                <CustomText style={styles.ClaimWithText}>{` ${handsPlayed}`}</CustomText>
              </>
            )}
            {claimCount > 1 && <CustomText style={styles.ClaimCountText}>{` (${claimCount}x Claimed)`}</CustomText>}
          </CustomView>
          <CustomText style={styles.TimeText}>{date}</CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )
}
