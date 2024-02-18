import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CombinedPotContainer: {
    position: 'absolute',
    top: ((Device.tableHeight / 2) - (101 * Device.tableScale)),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TotalPotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blackT30,
    borderRadius: 12 * Device.tableScale,
    paddingHorizontal: 8 * Device.tableScale
  } as ViewStyle,

  SplashPotContainer: {
    marginLeft: 4 * Device.tableScale,
  } as ViewStyle,

  Pot: {
    textAlign: 'center',
    fontFamily: fonts.semibold,
    fontSize: 12 * Device.tableScale,
    lineHeight: 17 * Device.tableScale,
    color: colors.palette.blue3F,
  } as TextStyle,

  SplashPot: {
    color: colors.palette.yellowF7,
  } as TextStyle,

  TotalPot: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
    color: colors.palette.white,
    marginLeft: 4 * Device.tableScale
  } as TextStyle,

  AmountBB: {
    fontSize: 9 * Device.tableScale,
    color: colors.palette.yellow6D6,
    fontFamily: fonts.medium
  } as TextStyle,
})
