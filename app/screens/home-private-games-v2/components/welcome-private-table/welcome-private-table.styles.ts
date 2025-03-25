import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ImageStyle: {
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      overflow: 'hidden'
    },

    HomeImage: {
      height: 355,
      width: Device.screenWidth,
      marginTop: -2,
      resizeMode: 'contain'
    } as ImageStyle,

    BottomContainer: {
      backgroundColor: colors.screenBackgroundColorHigh,
      alignItems: 'center',
      paddingVertical: 36,
      paddingHorizontal: 16
    } as ViewStyle,

    PokerBreakContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      alignSelf: 'center',
      width: 350,
      borderRadius: 8,
      padding: 15,
      marginTop: 10,
      backgroundColor: colors.palette.orange100
    },
    PokerBreakTagline: {
      color: isDark ? colors.palette.white : colors.palette.black,
      fontFamily: fonts.semibold,
      fontSize: 14,

      marginLeft: 5
    } as TextStyle,
    GamePlayDisabledTagline: {
      marginTop: 15,
      color: isDark ? colors.palette.white : colors.palette.gray,
      fontFamily: fonts.medium
    } as TextStyle,
    PokerBreakTime: {
      color: isDark ? colors.palette.white : colors.palette.redF27,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginRight: 10
    } as TextStyle,
    FlexRow: {
      flexDirection: 'row',
      alignItems: 'center'
    } as ViewStyle,
    PreHeader: {
      color: colors.palette.grey909,
      fontSize: 10,
      lineHeight: 16,
      letterSpacing: 2
    } as TextStyle,

    Header: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 20,
      fontFamily: fonts.medium,
      lineHeight: 24,
      letterSpacing: 0.3,
      marginVertical: 8
    } as TextStyle,

    Description: {
      color: colors.palette.grey909,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0.06,
      textAlign: 'center'
    } as TextStyle,

    ButtonContainer: {
      margin: 32
    } as ViewStyle,

    JoinTableImage: {
      width: 160,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      paddingBottom: 5
    } as ImageStyle,

    JoinTable: {
      color: colors.palette.brown6B,
      fontFamily: fonts.semibold,
      fontSize: 14,
      letterSpacing: 0.28,
      textTransform: 'uppercase'
    } as TextStyle,

    CreateTable: {
      fontFamily: fonts.semibold,
      fontSize: 14,
      letterSpacing: 0.28,
      color: colors.palette.black2A1,
      textTransform: 'uppercase'
    } as TextStyle,

    CreateImage: {
      width: 160,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: 5
    } as ImageStyle,

    CreateImageDisabled: {
      opacity: 0.4
    } as ImageStyle
  })
