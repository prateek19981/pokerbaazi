import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    OpenTable: {
      position: 'absolute',
      flexDirection: 'row',
      height: 36,
      borderRadius: 18,
      alignSelf: 'center',
      alignItems: 'center',
      backgroundColor: colors.palette.green04,
      shadowColor: colors.palette.green04,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 20,
      elevation: 4.5,
      zIndex: 10,
      bottom: 25 + Device.insetBottom / 2,
      borderColor: colors.palette.green2A,
      borderWidth: 1,
      justifyContent: 'space-between',
    } as ViewStyle,

    OpenTableForShuffledActive: {
      position: 'absolute',
      flexDirection: 'row',
      height: 36,
      borderRadius: 18,
      alignSelf: 'center',
      alignItems: 'center',
      backgroundColor: colors.palette.green04,
      shadowColor: colors.palette.green04,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 20,
      elevation: 4.5,
      zIndex: 10,
      bottom: 25 + Device.insetBottom / 2,
      borderColor: colors.palette.green2A,
      borderWidth: 1,
      justifyContent: 'space-between',
      left: -60,
      width: 140,
      paddingLeft: 20,
    } as ViewStyle,

    OpenTableText: {
      color: colors.palette.whiteFF,
      textAlign: 'center',
      fontSize: 12,
      fontFamily: fonts.medium,
      marginLeft: 16,
      marginRight: 6,
    } as TextStyle,

    UserTurnNotification: {
      position: 'relative',
      display: 'none',
      width: 18,
      height: 18,
      top: -5.65,
      right: 0,
      backgroundColor: colors.palette.redCC0,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    Exclamation: {
      color: colors.palette.whiteFF,
      fontSize: 14,
      fontFamily: fonts.regular,
      padding: 1,
      includeFontPadding: false,
    } as TextStyle,

    MR11: {
      marginRight: 11,
    },
  })
