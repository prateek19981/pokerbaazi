import { getImage } from '@assets'

const theme = {
  default: {
    displayTime: 5000,
    themes: {
      1: {
        backgroundImageUrl: getImage('micro_interaction_background-image'),
        headerImageUrl: getImage('micro_interaction_header-image'),

        headerImageStyle: {},
        containerStyle: {},
        genderImageStyle: {
          display: 'none'
        },
        titleTextStyle: {},
        descriptionTextStyle: {}
      },
      2: {
        backgroundImageUrl: getImage('micro_interaction_background-image'),
        genderImageUrl: getImage('micro_interaction_gender-image'),
        headerImageUrl: getImage('micro_interaction_header-image'),
        containerStyle: {},
        genderImageStyle: {},
        headerStyle: {},
        titleTextStyle: {},
        descriptionTextStyle: {}
      }
    }
  },
  table: {
    displayTime: 3000,
    themes: {
      1: {
        backgroundImageUrl: getImage('micro_interaction_background-image-no-border'),
        headerImageUrl: getImage('micro_interaction_header-image'),
        containerStyle: {},
        genderImageStyle: {
          display: 'none'
        },
        headerStyle: {},
        titleTextStyle: {},
        descriptionTextStyle: {}
      },
      2: {
        backgroundImageUrl: getImage('micro_interaction_background-image-no-border'),
        genderImageUrl: getImage('micro_interaction_gender-image'),
        headerImageUrl: getImage('micro_interaction_header-image'),
        containerStyle: {},
        headerStyle: {},
        titleTextStyle: {},
        descriptionTextStyle: {}
      }
    }
  }
}

export const getTheme = (isOnTable: boolean, themeId: number) => {
  const category = isOnTable ? theme.table : theme.default
  return {
    themeStyles: category.themes[themeId] || category.themes[1],
    duration: category.displayTime
  }
}