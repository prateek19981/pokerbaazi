import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FullFlex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  CardContainer: {
    marginLeft: 16,
    marginBottom: 14,
    marginRight: 15,
    marginTop: 10
  } as ViewStyle,

  ItemHeaderContainer: {
    paddingTop: 8,
    paddingLeft: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyEB,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ItemBodyContainer: {
    paddingTop: 12,
    paddingBottom: 3,
    paddingLeft: 8
  } as ViewStyle,

  DetailRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11
  } as ViewStyle,

  ActionTextContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 2,
    backgroundColor: colors.palette.blue67,
    minWidth: 33
  } as ViewStyle,

  ActionText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  UserActionTextContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 2,
    backgroundColor: colors.palette.grey777,
    width: 60,
    height: 16,
    marginRight: 14
  } as ViewStyle,

  ItemHeaderText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
    width: Device.horizontalScale(110)
  } as ViewStyle,

  SplashText: {
    position: 'absolute',
    right: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.red895,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.palette.yellowED,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.brown432,
    fontSize: 11,
  } as TextStyle,

  SplashTextAmount: {
    fontFamily: fonts.bold,
  } as TextStyle,

  UserActionText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  UsernameContainer: {
    width: Device.horizontalScale(120),
    paddingLeft: 12
  } as ViewStyle,

  UsernameText: {
    fontSize: 12,
    width: 100,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  ChipText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
    marginLeft: 3
  } as TextStyle,

  EVChopBackgroundImage: {
    width: 360,
    height: 'auto'
    // height: 199
  },

  EVStatsContainer: {
    paddingHorizontal: 10,
    position: 'relative',
    top: -10,
    minHeight: 32
  },

  EVHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    top: -10,
  },

  EVValue: {
    color: colors.palette.greyBDB
  },

  EVHeading: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.green78
  } as TextStyle,

  EVBackground: {
    flexDirection: 'column',
    marginTop: 20,
    marginBottom: -4
  },

  EVContainer: {
    paddingBottom: 4,
    marginHorizontal: 8
  } as ViewStyle,

  EVUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
  } as ViewStyle,

  EVStatsRow: {
    flexDirection: 'row',
    paddingBottom: 4
  } as ViewStyle,

  EVStatsText: {
    color: colors.palette.greyA6A,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsDivider: {
    color: colors.palette.grey646,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVStatsBoldText: {
    color: colors.palette.grey909,
    fontSize: 11,
    marginTop: 2
  } as TextStyle,

  EVDetailContainer: {
    marginHorizontal: 8,
    paddingTop: 4,
    borderBottomStartRadius: 8,
    borderBottomEndRadius: 8,
  } as ViewStyle,

  EVPointText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey373,
    marginRight: 25
  } as TextStyle,

  ItemSelfText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: isDark ? colors.palette.yellow85 : colors.palette.redF27
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,
})
