import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    MainCardContainerRefundTag: {
      flexDirection: 'column',
      backgroundColor: colors.palette.white245,
      marginHorizontal: 15,
      marginTop: 16,
      height: 128
    } as ViewStyle,
    MainCardContainer: {
      flexDirection: 'column',
      marginHorizontal: 15,
      marginTop: 16,
      height: 100
    } as ViewStyle,
    CardContainer: {
      flexDirection: 'row',
      height: 100
    } as ViewStyle,

    CardContent1: {
      flex: 3,
      paddingHorizontal: 14,
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingVertical: 8
    } as ViewStyle,

    TicketDate: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
      lineHeight: 15
    } as TextStyle,

    TicketDescContainer: {
      paddingTop: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    } as ViewStyle,

    TicketDesc: {
      flex: 1
    } as TextStyle,

    TicketTournament: {
      fontSize: 13,
      fontFamily: fonts.medium,
      color: colors.inverseBlackWhiteColor,
      lineHeight: 19
    } as TextStyle,

    TicketType: {
      fontSize: 11,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.gray52,
      paddingBottom: 6,
      lineHeight: 16
    } as TextStyle,

    TicketWorthContainer: {
      flexDirection: 'row'
    } as ViewStyle,

    TicketWorth: {
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.cardViewPrimaryLabelColor,
      lineHeight: 19
    } as TextStyle,

    TicketIcon: {
      width: 16,
      height: 16,
      marginHorizontal: 5
    } as ImageStyle,

    TicketValue: {
      fontSize: 13,
      fontFamily: fonts.medium,
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    CardContent2: {
      flex: 1,
      paddingRight: 14,
      paddingBottom: 6,
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    } as ViewStyle,

    Content2Icon: {
      justifyContent: 'center',
      paddingBottom: 0
    } as ViewStyle,

    TicketStatusContainer: {
      position: 'absolute',
      borderBottomLeftRadius: 8,
      borderTopRightRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.green0F,
      right: 0,
      top: 0
    } as ViewStyle,

    TicketStatusText: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.white,
      lineHeight: 17,
      paddingVertical: 4,
      paddingLeft: 9,
      paddingRight: 7
    } as TextStyle,

    ArrowWrapper: {
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      paddingRight: 9,
      flex: 1
    } as ViewStyle,

    Arrow: {
      borderColor: colors.palette.black,
      borderTopWidth: 0,
      borderRightWidth: 1,
      borderBottomWidth: 1,
      borderLeftWidth: 0,
      padding: 3,
      transform: [{ rotate: '-45deg' }]
    } as TextStyle,

    ArrowPosition: {
      top: 2,
      bottom: 5,
      left: 5,
      right: 5
    },

    TicketRemainingContainer: {
      flex: 0.7,
      justifyContent: 'flex-end'
    } as ViewStyle,

    TicketRemaining: {
      fontFamily: fonts.medium,
      fontSize: 13,
      color: colors.palette.gray52,
      lineHeight: 19
    } as ViewStyle,
    RefundContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6

    } as ViewStyle,
    RefundCustomTouchability: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingLeft: 7,
      paddingRight: 17,
      paddingTop: 7,
      alignItems: 'center'
    } as ViewStyle,
    RefundLeftContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4
    },

    ImageRefundTicket: {
      width: 12,
      height: 12

    } as ImageStyle,

    RefundNowText: {
      color: colors.palette.black80,
      fontFamily: fonts.medium,
      fontSize: 10,
      textAlignVertical: 'center'
    } as TextStyle,

    InfoIcon: {
      color: colors.palette.grey93
    }

  })
