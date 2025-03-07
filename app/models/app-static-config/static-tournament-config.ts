export const tournamentConfig = {
  showBanners: false,
  timeHelperTemplate: '',
  tourneyThemeCount: 100,
  timeHelperTemplateReplaceKey: '__TIME_DURATION__',
  tourneyGraphQLEnabled: false,
  ngeTourneyEnabled: false,
  chatAudioEnabled: false,
  freerollGraphQLEnabled: false,
  ngeFreerollEnabled: false,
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
  showBetaTagOnNGE: true,
  tournamentNudgeConfig: {
    'TOUR_START': {
      tableNudgeEnabled: true,
      tableNudgeInterval: 60000
    },
    'LATE_REG_FINISHED': {
      tableNudgeEnabled: true,
      tableNudgeInterval: 60000
    },
    'IN_THE_MONEY': {
      tableNudgeEnabled: true,
      tableNudgeInterval: 60000
    },
    'FINAL_TABLE': {
      tableNudgeEnabled: true,
      tableNudgeInterval: 30000
    }
  }
}
