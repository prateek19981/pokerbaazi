import { getImage } from '@assets'
import { memo, useRef } from 'react'
import { Image } from 'react-native'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@services'
import { images } from '@utils'
import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView } from '@components'
import { useNavigation } from '@react-navigation/native'
import { ITourneyHighlightsList } from '../../../../../../../models/home-tourney'
import { styles } from './tourney-highlights-list-item.styles'

interface ITournamentItem {
  tournament: ITourneyHighlightsList
  logoPath: string
  isLastItem: boolean
}

const TournamentHighlightsListItemComponent = (props: ITournamentItem) => {
  const { tournament, logoPath, isLastItem = false } = props

  const navigation = useNavigation()

  const handleNavigation = useRef((tourney: ITourneyHighlightsList) => {
    const params = {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tournamentId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverURL,
        tourneyName: tourney.tournamentName,
        tourneyShortName: tourney.tournamentShortName,
        listType: tourney.listType,
        isNGE: tourney.isNGE
      }
    }
    navigation.navigate(tourney.isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', params)
  }).current

  return (
    <CustomTouchableOpacity style={[styles.TourneyContainer, isLastItem && styles.LastTourneyContainer]} activeOpacity={0.9} onPress={() => handleNavigation(tournament)}>
      <CustomView style={styles.TourneyInfoContainer}>
        <Image source={{ uri: logoPath }} style={styles.TourneyLogo} resizeMode='contain' />
        <CustomView style={styles.TourneyInfo}>
          <CustomFastText style={styles.TourneyName}>{tournament.tournamentName}</CustomFastText>
          <CustomView style={styles.TourneyStartTime}>
            <CustomFastText style={styles.TourneyStartTimeText}>{getFormattedDate(tournament.startTime, DATE_FORMAT.MMM_DD_H_MM_A)}</CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={styles.TourneyDivider} />
      <CustomView style={styles.TourneyPrizeContainer}>
        <CustomView style={styles.TourneyBottomItemContainer}>
          <CustomImage resizeMode='contain' style={styles.TourneyBottomItemLogo} source={images.image_games_tournament_prize} />
          <CustomFastText style={styles.TourneyBottomItemText}>{`₹${convertNumberToCommasKLC(tournament.tournamentWinAmount)}`}</CustomFastText>
        </CustomView>
        {tournament.isPrizeTicket || tournament.firstRankPrize
          ? <CustomView style={styles.TourneyBottomItemContainer}>
            <CustomImage resizeMode='contain' style={styles.TourneyBottomItemLogo} source={tournament.isPrizeTicket ? getImage('tournament_icon_satellite') : images.image_tournament_first_prize} />
            <CustomFastText style={styles.TourneyBottomItemText}>{tournament.isPrizeTicket ? 'Ticket(s)' : `₹${convertNumberToCommasKLC(tournament.firstRankPrize || 0)}`}</CustomFastText>
          </CustomView>
          : null}
        <CustomView style={styles.TourneyBottomItemContainer}>
          <CustomImage resizeMode='contain' style={styles.TourneyBottomItemLogo} source={images.image_games_tournament_entry} />
          <CustomFastText style={styles.TourneyBottomItemText}>{tournament.isEntryTicket ? 'Ticket' : `₹${convertNumberToCommasKLC(tournament.buyIn || 0)}`}</CustomFastText>
        </CustomView>
      </CustomView>
    </CustomTouchableOpacity>
  )
}

export const TournamentHighlightsListItem = memo(TournamentHighlightsListItemComponent)
