import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  SectionTitle: {
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    fontSize: 14,
    marginTop: 24,
    marginBottom: 8,
  } as TextStyle,

  Container: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 8
  } as ViewStyle,

  SubContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginHorizontal: 16,
  } as ViewStyle,

  LowSuccessRateImage: {
    position: 'absolute',
    height: 15,
    width: 15,
    top: -5,
    left: -5
  } as ImageStyle,

  RecommendedItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    borderRadius: 8,
    paddingHorizontal: 16
  } as ViewStyle,

  OptionItemContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    marginBottom: 10,
  } as ViewStyle,

  IconContainer: {
    height: 40,
    width: 40,
    borderRadius: 8,
    borderColor: colors.palette.whiteD3,
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  UpiIconContainer: {
    width: 90,
    height: 40,
    borderRadius: 8,
    borderColor: isDark ? colors.palette.greyEE : colors.palette.whiteD3,
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  RecommendedText: {
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.grayB7 : colors.inverseBlackWhiteColor,
    marginHorizontal: 12,
    fontSize: 14,
    flex: 1
  } as TextStyle,

  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    marginRight: 3
  } as ViewStyle,

  PlaceholderOptionName: {
    fontFamily: fonts.regular,
    fontSize: 8,
    color: colors.palette.black,
    textAlign: 'center',
    padding: 3
  } as TextStyle,

  PlaceholderOptionNameUPI: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.black,
    textAlign: 'center',
    padding: 3
  } as TextStyle,

  BankName: {
    marginTop: 5,
    fontSize: 8,
    color: colors.inverseBlackWhiteColor,
    width: 40,
    textAlign: 'center'
  } as TextStyle,

  NoteContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    marginTop: 7,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.greyF1,
    borderLeftWidth: 2,
    borderLeftColor: colors.palette.goldFB,
    borderRadius: 2,
    alignItems: 'flex-start',
    paddingVertical: 5,
    marginBottom: 10
  } as ViewStyle,

  NoteBold: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    paddingHorizontal: 5
  } as TextStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    marginRight: 15,
    paddingRight: 16
  } as TextStyle,

  ViewAllTextContainer: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row'
  },

  ViewAllText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    paddingHorizontal: 6,
  } as TextStyle,

})
