export const tourneyNotificationConfig = {
  enable: true,
  blackListingScreens: ['HomePrivateGames', 'PokerTvMain', 'NPS', 'Cashier', 'More'],
  theme: {
    default: {
      displayTime: 5000,
      themes: {
        1: {
          backgroundImageKey: 'micro_interaction_background_image',
          headerImageKey: 'micro_interaction_header_image',
          headerImageStyle: {},
          containerStyle: {},
          genderImageStyle: {
            display: 'none'
          },
          titleTextStyle: {},
          descriptionTextStyle: {}
        },
        2: {
          backgroundImageKey: 'micro_interaction_background_image',
          genderImageKey: 'micro_interaction_gender_image',
          headerImageKey: 'micro_interaction_header_image',
          containerStyle: {},
          genderImageStyle: {},
          headerStyle: {},
          titleTextStyle: {},
          descriptionTextStyle: {}
        }
      }
    },
    table: {
      displayTime: 5000,
      themes: {
        1: {
          backgroundImageKey: 'micro_interaction_background_image_no_border',
          headerImageKey: 'micro_interaction_header_image',
          containerStyle: {},
          genderImageStyle: {
            display: 'none'
          },
          headerStyle: {},
          titleTextStyle: {},
          descriptionTextStyle: {}
        },
        2: {
          backgroundImageKey: 'micro_interaction_background_image_no_border',
          genderImageKey: 'micro_interaction_gender_image',
          headerImageKey: 'micro_interaction_header_image',
          containerStyle: {},
          headerStyle: {},
          titleTextStyle: {},
          descriptionTextStyle: {}
        }
      }
    }
  }
}