import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { ImageStyle, StyleProp } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import { DATE_FORMAT, TRACK_EVENTS, convertNumberToCommasKLC, getFormattedDate, trackEventCleverTap } from '@utils'

import { getImage } from '@assets'
import { makeStyles } from './discount-ticket-item.styles'
import { StoreRef } from '@models'

interface TicketProps {
  data: {
    tournamentName: string
    tournamentStartTimestamp: string | number
    serverId: string
    serverUrl: string
    tourneyId: any
    gtdAmount: number
    firstRankPrizeAmount: number
    totalBuyin: number
    totalDiscountedBuyin: number
    isPrizeTicket: boolean
    prizeTicketCount: number
    isNGE: boolean
    lobbyName?: string
  }
  containerStyle?: StyleProp<ImageStyle>
}

export const DiscountTicketItem: React.FunctionComponent<TicketProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { data, containerStyle = {} } = props
  const { tournamentName, tournamentStartTimestamp, gtdAmount, firstRankPrizeAmount, totalBuyin, totalDiscountedBuyin, serverId, serverUrl, tourneyId, isPrizeTicket, prizeTicketCount, lobbyName, isNGE } = data
  const navigation = useNavigation()

  const onTicketPressNavigate = () => {
    if (serverUrl && tournamentName && tourneyId) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          tourneyId,
          serverId,
          serverUrl,
          tourneyName: tournamentName,
          isNGE,
          lobbyName
        }
      })
    }
    trackEventCleverTap(TRACK_EVENTS.AIC_DB_TOURNAMENT_CLICKED, StoreRef.store.AuthStore, {
      tournament_name: tournamentName,
      prizepool: gtdAmount,
      buyin: totalBuyin,
      discounted_buyin: totalDiscountedBuyin
    })
  }

  return (
    <CustomTouchableOpacity onPress={onTicketPressNavigate} style={styles.ItemContainer}>
      <CustomImageBackground source = {getImage('image_aic_discounted_ticket_bg')} resizeMode={'stretch'} style={[styles.TicketContainer, containerStyle]}>
        <CustomView>
          <CustomText numberOfLines={1} style={styles.TicketValue}>{tournamentName}</CustomText>
          <CustomText style={styles.TicketDate}>{getFormattedDate(tournamentStartTimestamp, DATE_FORMAT.MMM_DD_H_MM_A)}</CustomText>
        </CustomView>
        <CustomView style={styles.DashedSeparator} />
        <CustomView style={styles.RowCenter}>
          <CustomView style={styles.RowWithFlex}>
            <CustomImage source={getImage('image_aic_trophy')} style={styles.TrophyIcon} resizeMode={'stretch'} />
            <CustomText style={styles.TicketValue}>{isPrizeTicket ? `${prizeTicketCount} Seats` : `₹${convertNumberToCommasKLC(gtdAmount)}`}</CustomText>
          </CustomView>
          <CustomView style={styles.RowWithFlex}>
            {!isPrizeTicket && <>
              <CustomImage source={getImage('image_aic_first_rank')} style={styles.RankIcon} resizeMode={'stretch'} />
              <CustomText style={styles.TicketValue}>{'₹'}{convertNumberToCommasKLC(firstRankPrizeAmount)}</CustomText>
            </>}
          </CustomView>
          <CustomView style={styles.RowWithFlex}>
            <CustomImage source={getImage('image_aic_money')} style={styles.MoneyIcon} resizeMode={'stretch'} />
            <CustomText style={styles.TicketValue}>
              <CustomText style={styles.BuyinText}>{'₹'}{convertNumberToCommasKLC(totalBuyin)}{' '}</CustomText>
              {'₹'}{convertNumberToCommasKLC(totalDiscountedBuyin)}
            </CustomText>
          </CustomView>
        </CustomView>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
