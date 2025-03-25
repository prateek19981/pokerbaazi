export const stateRestrictionConfig = {
  enabled: true,
  statesConfig: {
    34: {
      enable: true,
      timeSpentToast: {
        title: 'You are playing from __TIME__ minutes',
        initialIntervalMins: 60,
        intervalMins: 30
      },
      warningTime: {
        start: 22,
        end: 5
      },
      restrictionTime: {
        start: 0,
        end: 5
      },
      screenConfig: {
        TOURNAMENT_LOBBY: {
          warning: {
            alwaysEnabled: true,
            title: '',
            subTitle: 'As per state regulations, registrations, re-buys or re-entries are not allowed between 12-5 AM'
          },
          error: {
            title: 'No Registrations Allowed',
            subTitle: 'As per state regulations, registrations are not allowed between 12-5 AM'
          }
        },
        CASH_BUYIN: {
          error: {
            title: '',
            subTitle: 'As per state regulations, new buy-ins are not allowed between 12-5 AM'
          }
        },
        TABLE_BUYIN: {
          error: {
            title: '',
            subTitle: 'As per state regulations, new buy-ins are not allowed between 12-5 AM'
          }
        },
        TABLE_TOP_UP: {
          error: {
            title: '',
            subTitle: 'As per state regulations, new buy-ins are not allowed between 12-5 AM'
          }
        },
        PRIVATE_TABLE_LOBBY: {
          warning: {
            title: '',
            subTitle: 'Private table creation is restricted between 12:00-5:00 AM'
          },
          error: {
            title: '',
            subTitle: 'Private table creation is restricted between 12-5 AM'
          }
        },
        DEFAULT: {
          error: {
            title: 'No Registrations Allowed',
            subTitle: 'As per state regulations, buy-in not allowed 12-5 AM'
          }
        }
      }
    }
  }
}
