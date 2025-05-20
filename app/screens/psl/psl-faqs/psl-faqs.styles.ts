import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { fonts, colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  ScrollView: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ScrollContainer: {
    paddingBottom: Device.insetBottom + 32
  },

  FAQContainer: {
    backgroundColor: colors.palette.white,
    marginHorizontal: 16
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center'
  } as ViewStyle,

  QuestionContainer: {
    borderBottomWidth: 1,
    borderColor: colors.palette.black10,
    paddingBottom: 14,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  QuestionText: {
    flex: 1,
    color: colors.palette.black00,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  ExpandIcon: {
    transform: [{ rotate: '90deg' }]
  } as ImageStyle,

  AnswerContainer: {
    paddingBottom: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 0,
    borderColor: colors.palette.black10,
    flex: 1
  } as ViewStyle,

  AnswerText: {
    color: colors.palette.grey5B5,
    fontSize: 12,
    fontFamily: fonts.medium,
    flex: 1
  } as TextStyle,

  FaqWrapper: {
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    borderRadius: 16
  } as ViewStyle
})
