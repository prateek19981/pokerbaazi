import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black1C,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: Device.insetBottom + 30,
  } as ViewStyle,

  MaintenanceDataContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  MaintenanceDialogTitle: {
    fontFamily: fonts.medium,
    fontSize: 24,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  MaintenanceDialogDescription: {
    fontFamily: fonts.regular,
    fontSize: 16,
    marginHorizontal: 20,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  MaintenanceImage: {
    width: 280,
    height: 280,
  } as ImageStyle,

  TryAgain: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  } as ViewStyle,

  TryAgainText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,
})
