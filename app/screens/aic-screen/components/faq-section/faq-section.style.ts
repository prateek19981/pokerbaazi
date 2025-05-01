import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  FAQContainer: {
    backgroundColor: colors.palette.white,
    marginHorizontal: 16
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
    paddingBottom: 16,
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  QuestionText: {
    color: colors.palette.grey373,
    fontSize: 14,
    lineHeight: 17,
    width: Device.screenWidth - 32 - 62,
    marginLeft: 16,
    fontFamily: fonts.semibold
  },

  ExpandIcon: {
    transform: [{ rotate: '90deg' }],
    marginRight: 16
  },

  AnswerContainer: {
    paddingBottom: 14,
    borderBottomWidth: 0,
    borderColor: colors.palette.greyE2,
    paddingRight: 16,
    flex: 1
  } as ViewStyle,

  AnswerText: {
    color: colors.palette.grey646,
    fontSize: 12,
    lineHeight: 16,
    marginLeft: 16,
    fontFamily: fonts.medium,
    flex: 1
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
})
