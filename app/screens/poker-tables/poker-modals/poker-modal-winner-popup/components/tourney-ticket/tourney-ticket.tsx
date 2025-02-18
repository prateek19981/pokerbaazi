import React, { FunctionComponent, memo, useCallback } from 'react'
import { TourneyTicketProps } from './tourney-ticket.props'
import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView } from '@components'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { styles } from './tourney-ticket.styles'
import { useNavigation } from '@react-navigation/native'

const TourneyTicketComponent: FunctionComponent<TourneyTicketProps> = (props) => {
  const { ticket, gameType } = props

  const navigation = useNavigation()

  const handleTourneyClick = useCallback(() => {
    if (ticket) {
      const { name: tourneyName, serverId, serverUrl, lobbyName, isNGE, tournamentId: tourneyId } = ticket
      if (tourneyName && serverId && serverUrl && tourneyId) {
        const tourney = { tourneyId, serverId, gameType, serverUrl, tourneyName, isNGE }
        navigation.navigate(isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', { tourney })
      } else if (isNGE && tourneyName && lobbyName && serverUrl && tourneyId) {
        const tourney = { tourneyId, lobbyName, isNGE, gameType, serverUrl, tourneyName }
        navigation.navigate(isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', { tourney })
      }
    }
  }, [ticket, gameType])

  return (
    <CustomTouchableOpacity onPress={handleTourneyClick} activeOpacity={0.7} style={styles.TicketDetails}>
      <CustomImage style={styles.TicketImage} source={images.image_tournament_ticket} contentFit={'contain'}/>
      <CustomView style={styles.TicketContainer}>
        <CustomView style={styles.TicketIconContainer}>
          <CustomImage style={styles.TicketIcon} source={images.image_tournament_tickets_icon} />
          <CustomView style={styles.TicketTextContainer}>
            <CustomFastText style={styles.TicketText}>TICKET</CustomFastText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.TicketInfoContainer}>
          <CustomFastText style={styles.TicketName}>{ticket.name}</CustomFastText>
          <CustomFastText style={styles.TicketDate}>{formatDate(ticket.date, DATE_FORMAT.Do_MMMM_HH_mm)}</CustomFastText>
        </CustomView>
        <CustomImage style={styles.TicketArrowIcon} source={images.image_tournament_back_arrow} />
      </CustomView>
    </CustomTouchableOpacity>
  )
}

export const TourneyTicket = memo(TourneyTicketComponent)
