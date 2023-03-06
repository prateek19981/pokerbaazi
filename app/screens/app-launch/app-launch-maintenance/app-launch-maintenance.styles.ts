import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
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
    justifyContent: 'center',
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  MaintenanceDialogTitle: {
    fontFamily: fonts.medium,
    fontSize: 24,
    paddingVertical: 12,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  MaintenanceDialogDescription: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 24,
    marginHorizontal: 20,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  MaintenanceImageContainer: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  MaintenanceImage: {
    width: 280,
    height: 280,
  } as ImageStyle,

  TryAgain: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  } as ViewStyle,

  TryAgainText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,
})
