import React, { FunctionComponent, memo, useCallback } from 'react'
import { Image, View } from 'react-native'
import { TourneyTicketProps } from './tourney-ticket.props'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { styles } from './tourney-ticket.styles'
import { useNavigation } from '@react-navigation/native'

const TourneyTicketComponent: FunctionComponent<TourneyTicketProps> = (props) => {
  const { ticket, gameType } = props

  const navigation = useNavigation()

  const handleTourneyClick = useCallback(() => {
    if (ticket) {
      const { name: tourneyName, serverId, serverUrl, tournamentId: tourneyId } = ticket
      if (tourneyName && serverId && serverUrl && tourneyId) {
        const tourney = { tourneyId, serverId, gameType, serverUrl, tourneyName, }
        navigation.navigate('HomeTourneyDetails', { tourney })
      }
    }
  }, [ticket, gameType])

  return (
    <CustomTouchableOpacity onPress={handleTourneyClick} activeOpacity={0.7} style={styles.TicketDetails}>
      <Image style={styles.TicketImage} source={images.image_tournament_ticket} />
      <View style={styles.TicketContainer}>
        <CustomImage style={styles.TicketIcon} source={images.image_tournament_tickets_icon} />
        <View style={styles.TicketInfoContainer}>
          <CustomText style={styles.TicketName}>{ticket.name}</CustomText>
          <CustomText style={styles.TicketDate}>{formatDate(ticket.date, DATE_FORMAT.Do_MMMM_HH_mm)}</CustomText>
        </View>
        <CustomImage style={styles.TicketArrowIcon} source={images.image_tournament_back_arrow} />
      </View>
    </CustomTouchableOpacity>
  )
}

export const TourneyTicket = memo(TourneyTicketComponent)
