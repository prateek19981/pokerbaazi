import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  FAQContainer: {
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 30,
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center',
  },

  TitleContainer: {
    marginLeft: 10,
    marginBotton: 100,
    paddingBottom: 10
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontWeight: '500'
  },

  QuestionContainer: {
    borderBottomWidth: 1,
    borderColor: colors.palette.greyE9E,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  QuestionText: {
    marginLeft: 10,
    color: colors.palette.grey373,
    fontSize: 14,
    fontWeight: '500',
    width: (Device.screenWidth - 32) - 62,
  },

  ExpandIcon: {
    marginRight: 16,
    transform: [{ rotate: '90deg' }],
  },

  AnswerContainer: {
    paddingBottom: 10,
    borderBottomWidth: 0,
    borderColor: colors.palette.greyE2,
  } as ViewStyle,

  AnswerText: {
    marginLeft: 10,
    color: colors.palette.black80,
    fontSize: 14,
  },

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5,
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  VideoErrorContainer: {
    marginBottom: 18,
  },

  VideoError: {
    aspectRatio: 16/9,
    backgroundColor: colors.palette.black,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
