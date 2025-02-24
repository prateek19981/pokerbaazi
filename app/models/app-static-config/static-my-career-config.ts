export const myCareerConfig = {
  showWhatAreStats: true,
  whatAreStatsText: 'What Are Stats?',
  whatAreStatsLink: 'https://www.pokerbaazi.com',
  whatAreStatsLinkTitle: 'What Are Stats?',
  headerImageUri: 'https://mobile.pokerbaazi.com/config/assets/game-profile/career-header-image.webp',
  uriEn: 'https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/player-stats-en.mp4',
  uriHi: 'https://pb-app-download.sgp1.digitaloceanspaces.com/assets/video/player-stats-hi.mp4',
  shotsLogoUri: 'https://mobile.pokerbaazi.com/config/assets/game-profile/shots-logo.webp',
  videoAspectRatio: 1.25,
  videoWidthDeviceRatio: 0.95,
  shotsLogoAspectRatio: 4,
  gameStatsConfig: {
    defaultPeriod: 7,
    gameStatsFilters: [
      {
        desc: '',
        key: '7-days',
        selected: true,
        title: '7 Days',
        value: 7
      },
      {
        desc: '',
        key: '30-days',
        selected: false,
        title: '30 Days',
        value: 30
      },
      {
        desc: '',
        key: '90-days',
        selected: false,
        title: '90 Days',
        value: 90
      },
      {
        desc: '',
        key: 'lifetime',
        selected: false,
        title: 'Lifetime',
        value: 0
      }
    ],
    gameStatsMiniGameTypeFilters: [
      {
        desc: '',
        key: 'holdem',
        selected: true,
        title: 'Holdem',
        value: 1
      },
      {
        desc: '',
        key: '4-plo',
        selected: false,
        title: '4 PLO',
        value: 2
      },
      {
        desc: '',
        key: '5-plo',
        selected: false,
        title: '5 PLO',
        value: 17
      },
      {
        desc: '',
        key: '6-plo',
        selected: false,
        title: '6 PLO',
        value: 20
      },
      {
        desc: '',
        key: 'super-holdem',
        selected: false,
        title: 'Super Holdem',
        value: 21
      }
    ],
    ofpGameStatsFantasyGroupIdFilters: [
      {
        desc: '',
        key: 'progressive',
        selected: true,
        title: 'Progressive',
        value: 2
      },
      {
        desc: '',
        key: 'ultimate',
        selected: false,
        title: 'Ultimate',
        value: 17
      }
    ],
    gameStatsTournamentCareerFilters: [
      {
        desc: '',
        key: 'all_time',
        selected: true,
        title: 'All time',
        value: 0
      },
      {
        desc: '',
        key: 'nps',
        selected: false,
        title: 'NPS',
        value: 1
      },
      {
        desc: '',
        key: 'poy_25',
        selected: false,
        title: 'POY’25',
        value: 25
      }
    ]
  },
  npsTimerConfig: {
    startDate: '2025-02-23 00:00:00',
    endDate: '2025-03-25 00:00:00'
  },
  npsVisitTournamentButtonConfig: {
    tabItem: 'TAB3'
  }
}
