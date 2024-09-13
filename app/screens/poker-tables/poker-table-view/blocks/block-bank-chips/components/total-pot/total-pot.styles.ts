import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CombinedPotContainer: {
    position: 'absolute',
    top: ((Device.tableHeight / 2) - (101 * Device.tableScale)),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TotalPotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blackT30,
    borderRadius: 12 * Device.tableScale,
    paddingHorizontal: 8 * Device.tableScale,
    overflow: 'hidden',
    gap: 2 * Device.tableScale
  } as ViewStyle,

  TotalBombPotContainer: {
    overflow: 'visible'
  } as ViewStyle,

  SplashPotParentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashPotPlusContainer: {
    backgroundColor: colors.palette.blackT30,
    borderRadius: 12 * Device.tableScale,
    paddingLeft: 6.5 * Device.tableScale,
    paddingRight: 6 * Device.tableScale,
    paddingBottom: 0.7 * Device.tableScale,
    marginLeft: 4 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashPotPlusText: {
    color: colors.palette.yellowF7,
    fontFamily: fonts.semibold,
    fontSize: 14 * Device.tableScale
  } as TextStyle,

  SplashPotContainer: {
    marginLeft: 4 * Device.tableScale
  } as ViewStyle,

  BombPotIconContainer: {
    width: 10 * Device.tableScale,
    height: 10 * Device.tableScale,
    overflow: 'visible'
  } as ViewStyle,

  BombPotIcon: {
    height: 20 * Device.tableScale,
    width: 20 * Device.tableScale,
    top: -8 * Device.tableScale,
    left: -8 * Device.tableScale,
    position: 'absolute'
  } as ImageStyle,

  Pot: {
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 12 * Device.tableScale,
    lineHeight: 17 * Device.tableScale,
    color: colors.palette.blue3F
  } as TextStyle,

  SplashPot: {
    color: colors.palette.yellowF7
  } as TextStyle,

  TotalPot: {
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
    color: colors.palette.white
  } as TextStyle,

  AmountBB: {
    fontSize: 9 * Device.tableScale,
    color: colors.palette.yellow6D6,
    fontFamily: fonts.medium
  } as TextStyle
})
