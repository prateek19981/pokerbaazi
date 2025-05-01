import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    SupportMailText: {
      color: colors.palette.blue67,
      fontFamily: fonts.medium
    } as TextStyle,

    BreakupContainer: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08',
      paddingVertical: 12,
      borderRadius: 8
    },
    BreakupTexts: {
      color: isDark ? colors.palette.white : colors.palette.black
    },
    BreakupDetailTexts: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.black
    },
    LightGreySmallText: {
      color: colors.palette.greyA6A
    } as TextStyle,
    BreakupHeaderText: {
      color: colors.palette.grey909
    },
    BreakupItemContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      paddingVertical: 5
    } as ViewStyle,
    BoldText: {
      fontFamily: fonts.semibold,
      color: isDark ? colors.palette.white : colors.palette.black,
      fontSize: 16
    } as TextStyle,
    TaxContainer: {
      paddingVertical: 8
    } as ViewStyle,
    LineThrough: {
      textDecorationLine: 'line-through',
      marginRight: 3,
      fontSize: 12
    },
    BlueText: {
      color: colors.palette.blueF7
    } as TextStyle,
    BlackMediumText: {
      color: colors.palette.black212,
      fontFamily: fonts.medium
    } as TextStyle,
    GreenText: {
      color: isDark ? colors.palette.green65 : colors.palette.green4E
    },
    DottedLine: {
      color: isDark ? colors.palette.white03 : colors.palette.black212 + '1A',
      marginVertical: 5
    } as TextStyle,

    HorizontalPadding: {
      paddingHorizontal: 15
    } as ViewStyle,
    TobePaidContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    } as ViewStyle,
    RowCentered: {
      flexDirection: 'row',
      alignItems: 'center'
    } as ViewStyle,

    JustifyBetween: {
      justifyContent: 'space-between'
    } as ViewStyle,
    TaxesBreakupButton: {
      backgroundColor: isDark ? colors.palette.outerSpace838 : colors.palette.black2120,
      alignSelf: 'baseline',
      borderRadius: 4,
      paddingHorizontal: 10,
      paddingVertical: 4
    },
    TaxesBreakupButtonText: {
      color: isDark ? colors.palette.greyF2 : colors.palette.black212,
      fontSize: 12,
      lineHeight: 16
    },
    Rotate180: {
      transform: [{ rotate: '180deg' }]
    },
    TdsText: {
      color: colors.palette.black80,
      fontSize: 10,
      flex: 1,
      lineHeight: 15
    },
    TdsApplicable: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'center',
      backgroundColor: colors.palette.white,
      paddingVertical: 8,
      paddingHorizontal: 8,
      borderRadius: 8,
      marginTop: 10,
      marginHorizontal: 15
    },
    TdsApplicableIcon: {
      marginRight: 4
    },
    TaxesContainer: {
      backgroundColor: isDark ? colors.palette.grey414 : colors.palette.black212 + '08',
      paddingHorizontal: 15,
      paddingVertical: 10,
      marginTop: 4,
      borderRadius: 4
    } as ViewStyle,
    TaxesItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 5
    } as ViewStyle,
    TdsBonusInstantStyle: {
      marginTop: 8
    },
    TdsPrimaryTextStyle: {
      fontSize: 14,
      lineHeight: 17
    },
    StrikeThroughText: {
      textDecorationLine: 'line-through'
    } as TextStyle
  })
