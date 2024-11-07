import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: ColorsType, isDark: boolean) => StyleSheet.create({
  CardContainerWrapper: {
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    height: 110
  } as ViewStyle,

  CardContainerWrapperOld: {
    marginHorizontal: 8,
    marginVertical: 6
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 76
  } as ViewStyle,

  CardBottomContainer: {
    flex: 1,
    backgroundColor: colors.palette.grey,
    borderBottomRightRadius: 12,
    borderBottomLeftRadius: 12,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: 12
  } as ViewStyle,

  TableContentIcon: {
    alignSelf: 'center',
    marginTop: 7
  } as ImageStyle,

  TableDetailsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '19%'
  } as ViewStyle,

  SwitchImageContainer: {
    width: '57%',
    justifyContent: 'center',
    paddingLeft: 10
  } as ViewStyle,

  SwitchImage: {
    width: 76,
    height: 40
  },

  TableDetails: {
    fontSize: 16,
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 4,
    fontFamily: fonts.regular,
    color: colors.cardViewSectionHeaderValueColor
  } as TextStyle,

  TableDetailsValues: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D
  } as TextStyle,

  TableDetailsValuesRit: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
    marginTop: 2,
    width: 60,
    textAlign: 'center'
  } as TextStyle,

  TableDetailsValuesMiddle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
    marginTop: -2
  } as TextStyle,

  MinBuyinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContentIconSvgRow: {
    right: 5,
    top: 1,
    width: 16,
    height: 16
  } as ImageStyle,

  BottomTableDetailsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
    elevation: 99,
    width: 10
  } as ViewStyle,

  ArrowIcon: {
    opacity: 0
  } as ViewStyle,

  TurboBackgroundImg: {
    position: 'absolute',
    top: 15,
    right: 0,
    width: 24,
    height: 36,
    opacity: 0.2
  } as ImageStyle,

  TurboContainer: {
    position: 'absolute',
    top: -6,
    left: 2
  } as ViewStyle,

  AnonymousIcon: {
    width: 26,
    height: 26,
    marginTop: -4
  },

  TestLabel: {
    fontSize: 8,
    position: 'absolute',
    bottom: 4,
    right: 6,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular
  } as TextStyle,

  FlashFooterText: {
    color: isDark ? colors.inverseBlackWhiteColor : colors.palette.black2A3,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  RITBadge: {
    position: 'absolute',
    width: 30,
    height: 30,
    top: -10,
    right: 10,
    elevation: 1000,
    paddingHorizontal: 10,
    paddingVertical: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black46 : colors.palette.greyCC,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.whiteEA,
    flexDirection: 'row'
  } as ViewStyle,

  RITBadgeOld: {
    width: 46,
    height: 20
  } as ViewStyle,

  SwitchBackgroundImg: {
    position: 'absolute',
    top: 17,
    right: -3,
    width: 34,
    height: 50
  } as ImageStyle
})
