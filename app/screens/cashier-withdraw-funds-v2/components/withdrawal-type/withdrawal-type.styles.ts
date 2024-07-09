import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,
    ContentContainer: {
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      paddingBottom: 10,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      maxHeight: Device.screenHeight * 0.75,
    },
    Heading: {
      color: isDark ? colors.palette.white : colors.palette.black,
      fontSize: 16,
      fontFamily: fonts.medium,
      paddingHorizontal: 15,
      paddingVertical: 5,
      marginTop: 20,
    },
    UpiTextIconRow: {
      flex: 1,
      flexDirection: 'row',
    } as ViewStyle,

    UpiText: {
      color: colors.palette.black212,
      fontWeight: '400',
      fontSize: 14,
    },
    FlashIcon: {
      width: 20,
      height: 30,
      transform: [{ translateY: -15 }],
    },
    WithdrawButton: {
      padding: 14,
      margin: 14,
      borderRadius: 8,
      backgroundColor: colors.palette.green0F,
    } as ViewStyle,
    WithdrawButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,

    DisabledProceedButton: {
      padding: 14,
      margin: 14,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A,
    } as ViewStyle,

    BlueText: {
      color: colors.palette.blueF7,
    } as TextStyle,
    SettingsIconContainer: {
      borderRadius: 4,
      padding: 5,
      backgroundColor: isDark ? colors.palette.brown5B : colors.palette.pinkE1,
    },
    ViewWithdrawLimits: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? colors.palette.brown4A : colors.palette.whiteF6,
      paddingVertical: 4,
      paddingLeft: 5,
      paddingRight: 16,
      margin: -1,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.brown62 : colors.palette.pinkE1,
      borderRadius: 8,
    },
    WithdrawLimitsContainer: {
      marginHorizontal: 16,
      marginVertical: 10,
      borderWidth: 1,
      borderRadius: 8,
      borderColor: isDark ? colors.palette.brown62 : colors.palette.pinkE1,
    },
    ViewWithdrawCountText: {
      marginLeft: 4,
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      flex: 1,
    },
    WithdrawLimitsTable: {
      padding: 16,
    },
    CaretUp: {
      transform: [{ rotate: '180deg' }],
    },
    ViewWithdrawLimitBorderBottom: {
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
  })
