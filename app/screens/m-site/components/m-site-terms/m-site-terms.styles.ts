import { Device } from '@baazi-games/rn-utils-device'
import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  BodyTextContainer: {
    paddingHorizontal: 15,
    paddingTop: 25
  } as ViewStyle,

  HeaderText: {
    fontSize: 14,
    color: colors.palette.black212,
    fontWeight: '700'
  } as TextStyle,

  BodyText: {
    marginTop: 16,
    fontSize: 14,
    color: colors.palette.black80
  } as TextStyle,

  TermsContainer: {
    borderWidth: 1,
    borderColor: colors.palette.blueD0,
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    marginTop: 16
    // paddingHorizontal: 10,
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center'
  } as ViewStyle,

  QuestionContainer: {
    borderBottomWidth: 1,
    borderColor: colors.palette.greyE2,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  QuestionText: {
    marginLeft: 10,
    color: colors.palette.grey33,
    fontSize: 15,
    width: (Device.screenWidth - 32) - 62
  } as TextStyle,

  ExpandIcon: {
    marginRight: 16,
    transform: [{ rotate: '90deg' }]
  },

  AnswerContainer: {
    paddingBottom: 10,
    borderBottomWidth: 0,
    borderColor: colors.palette.greyE2
  } as ViewStyle,

  AnswerText: {
    marginLeft: 10,
    color: colors.palette.gray6A,
    fontSize: 13
  } as TextStyle
})
