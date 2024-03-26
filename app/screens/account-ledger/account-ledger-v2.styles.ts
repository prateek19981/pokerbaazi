import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    ScreenContainer: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorHigh,
    } as ViewStyle,

    Center: {
      justifyContent: 'center',
      alignItems: 'center',
    } as ViewStyle,

    FullFlex: {
      flex: 1,
    } as ViewStyle,

    NoDataText: {
      color: colors.palette.grey2B,
      fontSize: 12,
      lineHeight: 15,
      fontFamily: fonts.regular,
    } as ViewStyle,

    HeaderContainer: {
      backgroundColor: colors.palette.blue04,
    } as ViewStyle,

    TDSApplicableContainer: {
      backgroundColor: colors.palette.whiteO1,
      borderRadius: 16,
      margin: 16,
      padding: 16,
      alignItems: 'center',
    } as ViewStyle,

    TdsApplicableAmount: {
      color: colors.palette.white,
      fontFamily: fonts.semibold,
      fontSize: 24,
    } as TextStyle,

    TdsApplicableSubText: {
      color: colors.palette.greyBDB,
      fontSize: 10,
      lineHeight: 16,
      textAlign: 'center',
    } as TextStyle,

    TdsDeductionMsg: {
      color: colors.palette.greyF3F,
      fontSize: 12,
      lineHeight: 16,
      marginTop: 8,
      textAlign: 'center',
      marginHorizontal: Device.screenWidth * 0.06,
    } as TextStyle,

    SeeHow: {
      height: 32,
      marginTop: -1,
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
      backgroundColor: colors.palette.blue174F,
      flexDirection: 'row',
    } as ViewStyle,

    SeeHowText: {
      color: colors.palette.greyF2,
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.medium,
    } as TextStyle,

    IconBack: {
      height: 16,
      width: 16,
      transform: [{ rotate: '180deg' }],
    } as ViewStyle,

    ListFooterHeight: {
      height: 40,
    } as ViewStyle,

    TDSAlertRow: {
      flexDirection: 'row',
      alignItems: 'center',
      margin: 16,
      marginBottom: 0,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      padding: 10,
      paddingRight: 7,
      borderRadius: 8,
    },

    ButtonTextContainer: {
      marginLeft: 20,
      justifyContent: 'center',
      flex: 1,
      paddingRight: Device.screenWidth * 0.05,
    },

    CardIconOffset: {
      height: 48,
      width: 48,
    },

    OtherGreyStaticText: {
      color: colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium,
      marginBottom: 2,
    } as TextStyle,

    OtherGreySubText: {
      color: colors.palette.gre7A7,
      fontSize: 10,
      fontFamily: fonts.regular,
    } as TextStyle,

    MarchText: {
      color: colors.palette.black212,
    } as TextStyle,
  })
