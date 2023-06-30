import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FAQContainer: {
    borderRadius: 10,
    marginHorizontal: 8,
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center',
  } as ViewStyle,

  QuestionContainer: {
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: colors.palette.blue927,
  } as ViewStyle,

  QuestionText: {
    marginLeft: 10,
    color: colors.palette.whiteEA,
    fontSize: 15,
    width: (Device.screenWidth - 32) - 62,
  } as TextStyle,

  ExpandIcon: {
    marginRight: 16,
    transform: [{ rotate: '90deg' }],
    color: colors.palette.whiteEA,
  },

  AnswerContainer: {
    paddingBottom: 10,
    borderColor: isDark ? colors.palette.grayD4 : colors.palette.greyE2,
    backgroundColor: colors.palette.blue927,
  } as ViewStyle,

  AnswerText: {
    marginLeft: 10,
    color: colors.palette.grayD1,
    fontSize: 13,
  } as TextStyle,
})
