import { fonts, colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    DividerContainer: {
      overflow: 'hidden',
      height: 1,
      marginVertical: 16
    } as ViewStyle,

    DashedDivider: {
      borderStyle: 'dashed',
      borderWidth: 1,
      borderColor: colors.palette.greyD3D
    } as ViewStyle,

    ItemContainer: {
      borderRadius: 16,
      backgroundColor: colors.palette.greyF2,
      marginHorizontal: 16,
      marginTop: 16
    },
    TopItemContainer: {
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.white,
      padding: 16
    },
    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    ClaimButton: {
      height: 32,
      width: 80,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      backgroundColor: colors.palette.greyE9E
    },
    Flex1: {
      flex: 1
    },
    CashbackText: {
      color: colors.palette.black212,
      fontSize: 14
    },
    TicketContainer: {
      marginTop: 4,
      flexDirection: 'row',
      alignItems: 'center'
    },
    CashMoneyIcon: {
      width: 20,
      height: 25,
      marginRight: 12
    },
    TicketsIcon: {
      width: 24,
      height: 24,
      marginRight: 8
    },
    CoinsIcon: {
      width: 16,
      height: 16,
      marginLeft: 4
    },
    HandsIcon: {
      width: 11,
      height: 14
    },
    ClaimWithText: {
      color: colors.palette.grey909,
      fontSize: 12,
      fontFamily: fonts.medium
    },
    ClaimCountText: {
      color: colors.palette.green4E,
      fontSize: 12,
      fontFamily: fonts.medium

    },
    RowFlexEnd: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    TimeText: {
      color: colors.palette.grey909,
      fontSize: 10,
      lineHeight: 12,
      fontFamily: fonts.medium
    },

    MoreButton: {
      marginLeft: 4,
      flexDirection: 'row',
      alignItems: 'center'
    },

    MoreCountText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.bold,
      lineHeight: 19
    },
    MoreText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.bold,
      lineHeight: 19,
      textDecorationLine: 'underline'
    }
  })
