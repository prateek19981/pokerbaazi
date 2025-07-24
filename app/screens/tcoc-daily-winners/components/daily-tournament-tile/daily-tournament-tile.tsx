import React from 'react'
import { CustomFastText, CustomLinearGradient, CustomTouchableOpacity, CustomView } from '@components'
import { FEATURED_GRADIENT_COLORS, styles } from './daily-tournament-tile.styles'
import { WinnerTile } from '../winner-tile'
import { Tournament } from '../../tcoc-daily-winners.props'
import { translate } from '@translate'

export const DailyTournamentTile: React.FC<{ tournament: Tournament; onFinalTablePress: () => void }> = ({
  tournament,
  onFinalTablePress
}) => (
  <CustomView style={styles.TournamentContainer}>
    <CustomView style={styles.TournamentItemHeader}>
      <CustomFastText numberOfLines={2} style={styles.Title}>{tournament?.tournamentName}</CustomFastText>
      {!!tournament?.isFeatured && (
        <CustomView style={styles.FeaturedContainer}>
          <CustomLinearGradient colors={FEATURED_GRADIENT_COLORS} style={styles.LinearGradientFeatured} />
          <CustomFastText style={styles.FeaturedTitle}>{translate('nps.featured')}</CustomFastText>
        </CustomView>
      )}
    </CustomView>

    <CustomView style={styles.TournamentInfoContainer}>
      <CustomView style={styles.WinnerTileContainer}>
        <WinnerTile winner={tournament?.winners[0]} tournamentName={tournament.tournamentName} tournamentId={tournament.tournamentId} />
        <WinnerTile winner={tournament?.winners[1]} tournamentName={tournament.tournamentName} tournamentId={tournament.tournamentId} />
        <WinnerTile winner={tournament?.winners[2]} tournamentName={tournament.tournamentName} tournamentId={tournament.tournamentId} />
      </CustomView>
      <CustomTouchableOpacity style={styles.FinalTableButton} onPress={onFinalTablePress}>
        <CustomFastText style={styles.FinalTableText}>{translate('nps.npsDailyWinners.finalTable')}</CustomFastText>
      </CustomTouchableOpacity>
    </CustomView>
  </CustomView>
)
