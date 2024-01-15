import { Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      marginHorizontal: 16,
      marginVertical: 10,
      height: 127,
      backgroundColor: colors.cardViewBackgroundColor,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
      borderRadius: 16,
      borderCurve: 'continuous',
    } as ViewStyle,

    GameTypeBadge: {
      position: 'absolute',
      top: -8,
      left: 20,
      zIndex: 9,
      backgroundColor: colors.palette.redA80,
      height: 17,
      width: 64,
      justifyContent: 'center',
      borderRadius: 2,
      borderCurve: 'continuous',
    } as ViewStyle,

    GameTypeBadgeText: {
      textAlign: 'center',
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
    } as TextStyle,

    UserInfoContainer: {
      flex: 1,
      paddingHorizontal: 14,
      paddingTop: 12,
      borderRadius: 8,
      borderCurve: 'continuous',
    } as ViewStyle,

    CenterSpacedRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    EntryTitle: {
      color: isDark ? colors.inverseBlackWhiteColor : colors.palette.grey79,
      fontSize: 11,
      lineHeight: 16,
      fontFamily: fonts.regular,
      maxWidth: Device.screenWidth - 100,
    } as TextStyle,

    EntryTitleTicket: {
      color: colors.palette.green04,
      textDecorationLine: 'line-through',
    } as TextStyle,

    TopMargin: {
      marginTop: 5,
    } as ViewStyle,

    IconRowWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    IconRowWrapperBuyIn: {
      backgroundColor: colors.palette.green04,
      borderRadius: 4,
      borderCurve: 'continuous',
      width: 70,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    ContentIcon: {
      opacity: 0.9,
      width: 20,
      height: 20,
    } as ViewStyle,

    CenterRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    ContentValue: {
      fontSize: 18,
      fontFamily: fonts.medium,
      color: colors.inverseBlackWhiteColor,
      marginTop: -2,
      marginLeft: 3,
    } as TextStyle,

    TicketAlignment: {
      marginTop: -3,
      marginLeft: 5,
      marginRight: 5,
    } as ViewStyle,

    CashIcon: {
      width: 16,
      height: 16,
    } as ViewStyle,

    BuyInTicketValue: {
      color: isDark ? colors.inverseBlackWhiteColor : colors.palette.blackF3F,
      fontFamily: fonts.regular,
      fontSize: 12,
      marginLeft: 3,
    } as TextStyle,

    BuyInValue: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginLeft: 3,
    } as TextStyle,

    ProgressContainer: {
      flex: 1,
      justifyContent: 'center',
    } as ViewStyle,

    RedText: {
      color: isDark ? colors.inverseBlackWhiteColor : colors.palette.red104,
    } as TextStyle,

    Footer: {
      backgroundColor: isDark ? colors.palette.black2EE6 : colors.palette.greyEDF,
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
      height: 28,
    } as ViewStyle,

    FooterInfoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      marginLeft: 9,
    } as ViewStyle,

    FirstPrizeContainer: {
      minWidth: '40%',
    } as ViewStyle,

    Row: {
      flexDirection: 'row',
    } as ViewStyle,

    PlayerIcon: {
      width: 14,
      height: 14,
      marginRight: 4,
    } as ViewStyle,

    FooterValueText: {
      fontSize: 11,
      fontFamily: fonts.regular,
      color: isDark ? colors.inverseBlackWhiteColor : colors.palette.greyD4D,
    } as TextStyle,

    Flex: {
      flex: 1,
    } as ViewStyle,

    SpeedIcon: {
      width: 14,
      height: 14,
      marginRight: 0,
    } as ViewStyle,

    RegistrationTextContainer: {
      borderTopLeftRadius: 16,
      borderBottomRightRadius: 16,
      paddingHorizontal: 10,
      paddingVertical: 4,
      width: 111,
      flexDirection: 'row',
      justifyContent: 'space-around',
    } as ViewStyle,

    RegistrationText: {
      fontSize: 14,
      color: colors.palette.white,
      fontFamily: fonts.regular,
    } as TextStyle,

    ArrowWrapper: {
      justifyContent: 'center',
    } as ViewStyle,

    Arrow: {
      borderColor: colors.palette.white,
      borderTopWidth: 0,
      borderRightWidth: 1,
      borderBottomWidth: 1,
      borderLeftWidth: 0,
      padding: 3,
      transform: [{ rotate: '-45deg' }],
    } as TextStyle,

    ArrowPosition: {
      top: 2,
      bottom: 5,
      left: 5,
      right: 5,
    } as Insets,

    ToolTipText: {
      fontSize: 11,
      fontFamily: fonts.regular,
      color: colors.palette.white,
    } as TextStyle,
  })
