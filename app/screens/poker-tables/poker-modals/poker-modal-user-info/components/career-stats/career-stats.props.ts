import { CareerData } from '../../poker-modal-user-info.props'

export interface CareerStatsProps {
  careerData: CareerData
}

export const CareerStatsInfo = [
  [
    { title: 'Total Winnings', key: 'totalWinnings', preFix: '₹', image: 'image_stats_total_cashes' },
    { title: 'Tournaments Won', key: 'tournamentsWon', preFix: '', image: 'image_stats_tour_won' }
  ],
  [
    { title: 'Tournaments Cashed', key: 'tournamentsCashed', preFix: '', image: 'image_stats_tour_cashed' },
    { title: 'Tournaments Played', key: 'tournamentsPlayed', preFix: '', image: 'image_stats_tour_played' }
  ],
]
