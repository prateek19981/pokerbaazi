import { memo, useCallback, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { CustomFastText, CustomTouchableOpacity, CustomView, GestureScrollView } from '@components'
import { ITourneyHighlights } from '../../../../../models/home-tourney'
import { styles } from './tourney-highlights-list.styles'
import { useStores } from '@models'
import { TournamentHighlightsListItem } from './components/tourney-highlights-list-item'

interface ITourneyHighlightsListProps {
  specialHighlights: ITourneyHighlights
}

const MAX_TOURNAMENTS = 5
const OTHER_TAB = 'OTHERS'

const TourneyHighlightsListComponent = (props: ITourneyHighlightsListProps) => {
  const { specialHighlights: tourney } = props

  const store = useStores()
  const navigation = useNavigation()
  const redirectNoWhere = tourney.destinationPath === OTHER_TAB

  const [tourneyCount, setTourneyCount] = useState<number>(store.AppStaticConfigStore?.tournamentHighlightsConfig?.tournamentsCount || MAX_TOURNAMENTS)

  const handleViewAllClick = useCallback(() => {
    if (redirectNoWhere) {
      setTourneyCount(tourney.tournaments?.length)
    } else if (tourney.destinationPath) {
      navigation.navigate(tourney.destinationPath)
    }
  }, [tourney, redirectNoWhere])

  const FooterComponent = useCallback(() => {
    if (!tourney.isViewAll || (tourneyCount === tourney.tournaments.length && redirectNoWhere)) {
      return null
    }

    return (
      <CustomView style={styles.ViewAllContainer}>
        <CustomFastText style={styles.MoreEventsText}>More Events</CustomFastText>
        <CustomTouchableOpacity onPress={handleViewAllClick} activeOpacity={0.7} style={styles.ViewAllButtonContainer}>
          <CustomFastText style={styles.ViewAllButtonText}>View All</CustomFastText>
        </CustomTouchableOpacity>
      </CustomView>
    )
  }, [tourneyCount, tourney, redirectNoWhere])

  return (
    <GestureScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      {tourney.tournaments.slice(0, tourneyCount).map((tournament, index) => (
        <TournamentHighlightsListItem key={tournament.tournamentName} isLastItem={tourney.tournaments.length - 1 === index} logoPath={tourney.logoPath} tournament={tournament} />
      ))}
      <FooterComponent />
    </GestureScrollView>
  )
}

export const TourneyHighlightsList = memo(TourneyHighlightsListComponent)
