import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardContainerWrapper: {
    marginHorizontal: 8,
    marginVertical: 6,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 65
  } as ViewStyle,

  TableContentIcon: {
    alignSelf: 'center',
    marginTop: 7
  } as ImageStyle,

  TableDetailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '19%'
  } as ViewStyle,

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
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center'
  } as ViewStyle,

  BombPotIcon: {
    width: 36,
    height: 47
  } as ImageStyle,

  TurboBackgroundImg: {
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
  } as TextStyle
})
