import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    GameTypeContainer: {
      backgroundColor: colors.palette.greyF2,
      marginTop: 17 * Device.tableScale,
      marginHorizontal: 8 * Device.tableScale,
      borderRadius: 16,
    },

    Container: {
      backgroundColor: colors.cardViewBackgroundColor,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
      paddingHorizontal: 15 * Device.tableScale,
      paddingVertical: 4,
      borderRadius: 16,
    } as ViewStyle,

    HeaderContainer: {
      flexDirection: 'row',
      minHeight: 35 * Device.tableScale,
      paddingLeft: 2 * Device.tableScale,
      paddingRight: 8 * Device.tableScale,
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    HeaderIconContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12 * Device.tableScale,
      marginBottom: 10 * Device.tableScale,
      marginHorizontal: 18 * Device.tableScale,
    } as ViewStyle,

    DividerContainer: {
      overflow: 'hidden',
      height: 2,
      marginVertical: 3,
    },

    DashedDivider: {
      borderStyle: 'dashed',
      borderWidth: 1.5,
      margin: -1,
      marginBottom: 0,
      borderColor: isDark ? colors.palette.black27 : colors.palette.greyBEB,
    },

    TotalPlayedHandsContainer: {
      marginLeft: 10 * Device.tableScale,
    },

    Row: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    CardsIcon: {
      marginTop: -1 * Device.tableScale,
    },

    GameTypeTag: {
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.medium,
      color: colors.palette.white,
      paddingHorizontal: 13 * Device.tableScale,
      paddingVertical: Device.tableScale,
      backgroundColor: colors.palette.blue67,
      borderRadius: 2,
      overflow: 'hidden',
      textTransform: 'uppercase',
    } as TextStyle,

    HeadingText: {
      fontSize: 12,
      lineHeight: 15,
      fontFamily: fonts.medium,
      color: colors.palette.black212,
      marginLeft: 3 * Device.tableScale,
    },

    TimeIconContainer: {
      flexDirection: 'row',
      alignSelf: 'center',
    } as ViewStyle,

    StartDate: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.grey909,
      marginLeft: 4,
    } as TextStyle,

    ContentContainer: {
      paddingVertical: 8 * Device.tableScale,
      paddingRight: 10 * Device.tableScale,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    } as ViewStyle,

    DataItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    DataItemIconPadding: {
      paddingVertical: 3 * Device.tableScale,
      paddingHorizontal: 4 * Device.tableScale,
      backgroundColor: colors.palette.greyF2,
      borderRadius: 4 * Device.tableScale,
      marginRight: 4 * Device.tableScale,
    },

    ProfitLossIconPadding: {
      paddingVertical: 6 * Device.tableScale,
      paddingHorizontal: 4 * Device.tableScale,
      borderRadius: 4 * Device.tableScale,
      marginRight: 4 * Device.tableScale,
    },

    ProfitAmountColor: {
      backgroundColor: colors.palette.green729,
    },

    LossAmountColor: {
      backgroundColor: colors.palette.red00F,
    },

    DataItemImage: {
      height: 18 * Device.tableScale,
      width: 18 * Device.tableScale,
    } as ViewStyle,

    DataItemValue: {
      fontFamily: fonts.medium,
      fontSize: 14,
      color: colors.inverseBlackWhiteColor,
      marginLeft: 4 * Device.tableScale,
    } as TextStyle,

    DataItemSubValue: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.inverseBlackWhiteColor,
    } as TextStyle,

    DataItemLabel: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.greyA9A,
      marginTop: 4 * Device.tableScale,
      marginLeft: 4 * Device.tableScale,
    } as TextStyle,

    DataItemIcon: {
      paddingHorizontal: 2 * Device.tableScale,
    } as ViewStyle,

    SuperHoldemType: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 8 * Device.tableScale,
      paddingVertical: Device.tableScale,
      borderRadius: 2 * Device.tableScale,
    } as ViewStyle,

    SuperTag: {
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.medium,
      color: colors.palette.white,
      textTransform: 'uppercase',
    } as TextStyle,
  })
