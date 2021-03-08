import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const containerHeight = 32 * Device.tableScale
const containerWidth = 64 * Device.tableScale

export const styles = StyleSheet.create({
  Touchable: {
    position: 'absolute',
    top: (Device.tableHeight / 2),
    left: Device.tableWidth / 2 - containerWidth / 2,
    height: containerHeight + 25 * Device.tableScale,
    width: containerWidth,
    zIndex: 3.3,
    backgroundColor: colors.transparent,
  } as ViewStyle,

  Container: {
    position: 'absolute',
    top: (Device.tableHeight / 2) + (25 * Device.tableScale),
    left: Device.tableWidth / 2 - containerWidth / 2,
    backgroundColor: colors.palette.black1,
    height: containerHeight,
    width: containerWidth,
    borderRadius: 4 * Device.tableScale,
    opacity: 1,
    borderWidth: 0.5 * Device.tableScale,
    borderColor: colors.palette.grey70,
    zIndex: 3,
  } as ViewStyle,

  noteIndicatorBlock: {
    display: 'none',
    opacity: 0,
    backgroundColor: colors.palette.lighterGrey,
    position: 'absolute',
    top: containerHeight / 2 - 6.5,
    left: -5.5,
    justifyContent: 'center',
    alignItems: 'center',
    height: 10,
    width: 10,
    borderRadius: 2.5
  } as ViewStyle,

  noteIndicatorText: { fontSize: 8, fontWeight: 'bold' } as TextStyle,

  BadgeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  } as ViewStyle,

  BadgeMoney: {
    color: colors.palette.yellow0B,
    fontFamily: fonts.regular,
    fontSize: 12 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 13 * Device.tableScale,
    height: containerHeight / 2,
    includeFontPadding: false,
    width: 60 * Device.tableScale,
    paddingVertical: 0,
  } as TextStyle,

  BadgeTitle: {
    marginHorizontal: 3 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    textAlign: 'center',
    lineHeight: 12 * Device.tableScale,
    height: containerHeight / 2,
    width: 60 * Device.tableScale,
    includeFontPadding: false,
    paddingVertical: 0,
  } as TextStyle,

  BadgeBlack: {
    position: 'absolute',
    fontFamily: fonts.regular,
    backgroundColor: colors.palette.black75,
    top: Device.tableHeight / 2 + (12 * Device.tableScale),
    left: Device.tableWidth / 2 - containerWidth / 2,
    width: containerWidth,
    zIndex: 3.1,
  } as ViewStyle,

  LastTurnBadge: {
    position: 'absolute',
    fontFamily: fonts.regular,
    backgroundColor: colors.palette.red45,
    borderRadius: 2 * Device.tableScale,
    paddingHorizontal: 0,
    top: Device.tableHeight / 2 + (11 * Device.tableScale),
    left: Device.tableWidth / 2 - containerWidth / 2,
    zIndex: 3.2,
    width: null,
  } as ViewStyle,

  BadgeBlackText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 7 * Device.tableScale,
    lineHeight: 8 * Device.tableScale,
    paddingHorizontal: 0,
    includeFontPadding: false,
    paddingVertical: 1,
    textAlign: 'center'
  } as TextStyle,

  BadgeBlackTextBig: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12 * Device.tableScale,
    lineHeight: 13 * Device.tableScale,
    paddingHorizontal: 0,
    includeFontPadding: false,
    paddingVertical: 1,
    textAlign: 'center'
  } as TextStyle,

  LastTurnBadgeText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
    lineHeight: 9 * Device.tableScale * 1.4,
    includeFontPadding: false,
    paddingVertical: 0,
    textAlign: 'center'
  } as TextStyle,

  Divider: {
    height: 2,
    width: '80%',
  } as ViewStyle,

  Allin: { backgroundColor: colors.palette.redA8 } as ViewStyle,
  Raise: { backgroundColor: colors.palette.orangeD3 } as ViewStyle,
  Fold: { backgroundColor: colors.palette.green36 } as ViewStyle,
  Call: { backgroundColor: colors.palette.green4C } as ViewStyle,
  Check: { backgroundColor: colors.palette.green4C } as ViewStyle,
  Straddle: { backgroundColor: colors.palette.blueC9 } as ViewStyle,
  SB: { backgroundColor: colors.palette.blueC9 } as ViewStyle,
  BB: { backgroundColor: colors.palette.blueC9 } as ViewStyle,

  AllinText: { color: colors.palette.white } as ViewStyle,
  RaiseText: { color: colors.palette.white } as ViewStyle,
  FoldText: { color: colors.palette.black21 } as ViewStyle,
  CallText: { color: colors.palette.white } as ViewStyle,
  CheckText: { color: colors.palette.white } as ViewStyle,
  StraddleText: { color: colors.palette.white } as ViewStyle,
  SBText: { color: colors.palette.white } as ViewStyle,
  BBText: { color: colors.palette.white } as ViewStyle
})
