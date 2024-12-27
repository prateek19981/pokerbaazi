import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  FAQContainer: {
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    marginBottom: 24,
    marginTop: 24
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center'
  },

  TitleContainer: {
    marginBottom: 24
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    backgroundColor: colors.palette.grey343
  },

  QuestionContainer: {
    borderBottomWidth: 1,
    borderColor: colors.palette.black10,
    paddingBottom: 14,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  QuestionText: {
    color: colors.palette.black212,
    fontSize: 14,
    lineHeight: 17,
    width: Device.screenWidth - 32 - 62,
    marginLeft: 12
  },

  ExpandIcon: {
    transform: [{ rotate: '90deg' }],
    marginRight: 12
  },

  AnswerContainer: {
    paddingBottom: 14,
    borderBottomWidth: 0,
    borderColor: colors.palette.greyE2
  } as ViewStyle,

  AnswerText: {
    color: colors.palette.grey646,
    fontSize: 12,
    lineHeight: 15,
    marginLeft: 12
  },

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular
  } as TextStyle,
  FaqWrapper: {
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    borderRadius: 16
  }
}))
