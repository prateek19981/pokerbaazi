import { ImageStyle, Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: colors.palette.white,
    } as ViewStyle,

    AbsoluteCenter: {
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2,
      position: 'absolute',
      left: 0,
      right: 0,
      top: Device.tableTabsTop + 40,
      bottom: 0,
    } as ViewStyle,

    HeaderStyle: {
      backgroundColor: colors.palette.blue04,
    } as ViewStyle,

    WhiteHeaderStyle: {
      backgroundColor: colors.palette.white,
    } as ViewStyle,

    IconBack: {
      height: 32,
      width: 32,
    } as ViewStyle,

    IconBackHitSlop: {
      top: 44,
      bottom: 44,
      left: 44,
      right: 44,
    } as Insets,

    LoaderContainer: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 9,
      justifyContent: 'center',
      alignItems: 'center',
      top: Device.tableTabsTop + 40,
    } as ViewStyle,

    ShieldLogo: {
      height: 20,
      width: 20,
    } as ImageStyle,

    CancelButton: {
      backgroundColor: colors.palette.white,
      borderWidth: 2,
      borderColor: colors.palette.blue67,
    } as ViewStyle,

    CancelText: {
      color: colors.palette.blue67,
    } as TextStyle,
  })
