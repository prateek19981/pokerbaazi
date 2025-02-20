export const winnersModuleConfig = {
  enabled: false,
  flagName: 'npsWinnerSeenCount',
  WinnerModalVisibilityConfig: {
    maxShowCount: 90,
    maxShowDate: '2025-12-31'
  },
  lobbyInngress: {
    ingressText: 'National Poker Series 2025',
    ingressIcon: 'nps-logo'
  },
  statsData: [
    {
      id: 'stats-card',
      row1: 2,
      row2: 2,
      tournamentName: 'ALL EVENTS 2025',
      data: [
        { title: '1.2L', subtitle: 'Total Entries' },
        { title: '25+', subtitle: 'Total Grind Hours' },
        { title: '15M', subtitle: 'Total Hands Played' },
        { title: '10k', subtitle: 'ITM Players' }
      ]
    },
    {
      id: 'stats-card',
      row1: 1,
      row2: 3,
      tournamentName: 'ALL EVENTS 2025',
      data: [
        { title: 'Maharashtra (105)', subtitle: 'Highest Medal Tally' },
        { title: '10', subtitle: '50L+ Scores' },
        { title: '25', subtitle: '10L+ Scores' },
        { title: '100', subtitle: '1L+ Scores' }
      ]
    }
  ]
}
