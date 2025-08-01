export const tournamentConfig = {
  showBanners: false,
  showBetaTagOnNGE: false,
  timeHelperTemplate: '',
  tourneyThemeCount: 100,
  timeHelperTemplateReplaceKey: '__TIME_DURATION__',
  willPausePlaceholderLabel: 'This tournament will pause when __PLAYER_COUNT__ players are left and will resume __LOCATION__ on __RESUME_TIME__.',
  willResumePlaceholderLabel: 'This tournament is currently paused and will resume on __RESUME_TIME__ __LOCATION__.',
  tournamentPauseFooterLabel: 'Tournament is currently paused',
  fetchTableHandHistoryFromAPI: false,
  tourneyGraphQLEnabled: false,
  ngeTourneyEnabled: false,
  chatAudioEnabled: false,
  freerollGraphQLEnabled: false,
  ngeFreerollEnabled: false,
  newTourneyDetailsDesign: false,
  ngeTourneyFeatures: false,
  showPlayerEliminationAnimation: false,
  specialTourneyData: {
    specialTourneyIdentifier: '',
    matchStartsWith: false,
    specialTrophyIdentifiers: [],
    specialTourneyImageUrls: {
      satellite: '',
      bountyKnockout: '',
      timer: '',
      trophy: '',
      default: '',
      multiDayQualifier: ''
    }
  },
  ngeDelightFeaturesEnabled: false,
  dealerChatActionConfig: {
    enabled: false
  },
  showTourneyStatsOnBreak: false,
  showTourneyStatsOnBreakV2: false,
  showCareerDataInTourneyStats: false,
  showCareerDataInTourneyStatsV2: false,
  tournamentNudgeConfig: {
    enabled: false,
    paidPlacesAway: 5,
    duration: 3000,
    showStarPlayerJoined: false,
    showYouAreInITM: false,
    showLateRegFinished: false,
    stages: {
      TOUR_START: {
        tableNudgeEnabled: true,
        tableNudgeInterval: 10000,
        rankJumpConfig: {
          minRankJump: 10,
          remainingPlayersOdds: 0.10
        },
        showChipLeaderChanged: false,
        showPlacesLeftForITM: false,
        showPayJump: false,
        showRankUp: false,
        showRankDown: false,
        showTopTenRank: false
      },
      LATE_REG_FINISHED: {
        tableNudgeEnabled: true,
        tableNudgeInterval: 10000,
        rankJumpConfig: {
          minRankJump: 10,
          remainingPlayersOdds: 0.10
        },
        showChipLeaderChanged: false,
        showPlacesLeftForITM: false,
        showPayJump: false,
        showRankUp: false,
        showRankDown: false,
        showTopTenRank: false
      },
      IN_THE_MONEY: {
        tableNudgeEnabled: true,
        tableNudgeInterval: 10000,
        rankJumpConfig: {
          minRankJump: 10,
          remainingPlayersOdds: 0.10
        },
        showChipLeaderChanged: false,
        showPlacesLeftForITM: false,
        showPayJump: false,
        showRankUp: false,
        showRankDown: false,
        showTopTenRank: false
      },
      FINAL_TABLE: {
        tableNudgeEnabled: true,
        tableNudgeInterval: 10000,
        rankJumpConfig: {
          minRankJump: 10,
          remainingPlayersOdds: 0.10
        },
        showChipLeaderChanged: false,
        showPlacesLeftForITM: false,
        showPayJump: false,
        showRankUp: false,
        showRankDown: false,
        showTopTenRank: false
      }
    }
  },
  finalDayPrizeLabel: 'Payouts for the specified ranks have been announced; the remaining will be updated later.',
  dynamicTournamentLobbyConfig: {},
  isMiniLobbySearchEnabled: false,
  isITMAnimationEnabled: false,
  isBubbleAnimationEnabled: false,
  ftAnimationConfig: {
    enabled: false,
    animationThreshold: 15000,
    themeChangeDelay: 2000
  }
}
