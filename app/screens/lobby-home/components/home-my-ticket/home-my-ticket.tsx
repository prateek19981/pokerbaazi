import React, { useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { getImage } from '@assets'
import { useStores } from '@models'
import { styles } from './home-my-tickets.styles'
import { CustomTicketCard } from '@components'
import { CustomImage, CustomImageBackground, CustomText, CustomPressable, CustomView } from '@components'
import { DATE_FORMAT, getFormattedDate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { ImageStyle, ViewStyle } from 'react-native'

export const MyTicketsWidget = observer(({ containerStyle }: { containerStyle?: ViewStyle | ImageStyle }) => {
  const store = useStores()
  const navigation = useNavigation()

  const { activeTickets } = store.UserTicketsV2Store
  const { myTicketsConfig } = store.AppStaticConfigStore
  const ticketsOnHome = activeTickets?.[0] || {}

  const handleNavigateToTickets = useCallback((): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_HOMEPAGE_CLICKED, store.AuthStore, {
      source: 'view_all',
      is_group_ticket: ticketsOnHome?.isGroupTicket,
      ticket_name: ticketsOnHome?.title
    })
    navigation.navigate('DrawerMyTickets')
  }, [ticketsOnHome.isGroupTicket, ticketsOnHome.title])

  const handleNavigateToTicketDetails = useRef((ticketGroupId: number): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_HOMEPAGE_CLICKED, store.AuthStore, {
      source: 'view_all',
      is_group_ticket: ticketsOnHome?.isGroupTicket,
      ticket_name: ticketsOnHome?.title,
      refundable: ticketsOnHome?.isRefundable,
      buy_in: ticketsOnHome?.ticketAmount,
      expiry_date: getFormattedDate(ticketsOnHome?.ticketExpiryTimestamp, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)
    })
    navigation.navigate('MyTicketDetails', { ticketGroupId })
  }).current

  const onTicketCardPress = useCallback((): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_HOMEPAGE_CLICKED, store.AuthStore, {
      source: 'ticket',
      is_group_ticket: ticketsOnHome?.isGroupTicket,
      ticket_name: ticketsOnHome?.title,
      refundable: ticketsOnHome?.isRefundable,
      buy_in: ticketsOnHome?.ticketAmount,
      expiry_date: getFormattedDate(ticketsOnHome?.ticketExpiryTimestamp, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)
    })
    handleNavigateToTicketDetails(ticketsOnHome.ticketGroupId)
  }, [ticketsOnHome.isGroupTicket, ticketsOnHome.title])

  useEffect(() => {
    if (myTicketsConfig.myTicketsV2Enabled) {
      store.UserTicketsV2Store.getActiveTickets()
    }
  }, [])

  if (!myTicketsConfig.myTicketsV2Enabled || !ticketsOnHome?.ticketGroupId) {
    return null
  }

  return (
    <CustomImageBackground style={[styles.Container, containerStyle as ImageStyle]} source={getImage('image_ticket_home_bg')}>
      <CustomView style={styles.HeaderContainer}>
        <CustomImage style={styles.HeaderTicketImg} source={getImage('image_ticket_home_ticket')} />
        <CustomView style={styles.HeaderTextContainer}>
          <CustomText style={styles.HeaderTitle}>{myTicketsConfig?.homeScreenCard?.title ?? ''}</CustomText>
          <CustomText style={styles.HeaderSubtitle}>{myTicketsConfig?.homeScreenCard?.description ?? ''}</CustomText>
        </CustomView>
      </CustomView>
      <CustomTicketCard {...ticketsOnHome} cutOutBgColor={colors.palette.greyEBE} onNavigate={onTicketCardPress} />
      <CustomPressable onPress={handleNavigateToTickets} style={styles.BottomContainer}>
        <CustomText style={styles.BottomText}>{myTicketsConfig.homeScreenCard?.buttonText ?? ''}</CustomText>
        <CustomImage style={styles.BottomIcon} source={getImage('image_ticket_home_next_icon')} />
      </CustomPressable>
    </CustomImageBackground>
  )
})
