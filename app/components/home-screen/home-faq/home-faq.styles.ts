import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FAQContainer: {
    borderWidth: 1,
    borderColor: isDark ? colors.palette.grayD4 : colors.palette.blueD0,
    backgroundColor: isDark ? colors.palette.black13 : colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16,
    marginTop: 16,
    // paddingHorizontal: 10,
  } as ViewStyle,

  SectionContainerStyle: {
    justifyContent: 'center'
  } as ViewStyle,

  QuestionContainer: {
    borderBottomWidth: 1,
    borderColor: isDark ? colors.palette.grayD4 : colors.palette.greyE2,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  QuestionText: {
    marginLeft: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey33,
    fontSize: 15,
    width: (Device.screenWidth - 32) - 62,
  } as TextStyle,

  ExpandIcon: {
    marginRight: 16,
    transform: [{ rotate: '90deg' }],
  },

  AnswerContainer: {
    paddingBottom: 10,
    borderBottomWidth: 0,
    borderColor: isDark ? colors.palette.grayD4 : colors.palette.greyE2,
  } as ViewStyle,

  AnswerText: {
    marginLeft: 10,
    color: isDark ? colors.palette.grayD1 : colors.palette.gray6A,
    fontSize: 13,
  } as TextStyle,

  FAQFooterContainer: {
    flexDirection: 'row',
    marginTop: 16,
    marginHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  ChatHelperText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 18,
    fontFamily: fonts.medium
  } as TextStyle,

  ChatButton: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 10,
    height: 40,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  ChatText: {
    marginLeft: 8,
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,
})
