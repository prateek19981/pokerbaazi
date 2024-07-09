import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    WithdrawMode: {
      marginHorizontal: 15,
      marginVertical: 4,
    } as ViewStyle,
    RecommendedText: {
      fontSize: 10,
      color: colors.palette.white,
    } as TextStyle,
    RecommendedContainer: {
      borderTopLeftRadius: 6,
      borderTopRightRadius: 6,
      paddingHorizontal: 8,
      paddingTop: 3,
      paddingBottom: 15,
      alignSelf: 'baseline',
      transform: [{ translateY: 12 }],
    } as ViewStyle,
    WithdrawModeContainer: {
      padding: 2,
      borderRadius: 12,
    } as ViewStyle,
    UpiMainRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,
    UpiContainer: {
      paddingHorizontal: 10,
      paddingVertical: 18,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
      borderRadius: 10,
    } as ViewStyle,
    UncheckedIcon: {
      fontSize: 24,
      color: colors.palette.grey999,
      marginRight: 16,
    } as ViewStyle,
    CheckedIcon: {
      fontSize: 24,
      color: colors.palette.blueF7,
      marginRight: 16,
    } as ViewStyle,
    ModeTitleContainer: {
      flex: 1,
    } as TextStyle,
    RowCentered: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    ModeTitle: {
      fontFamily: fonts.medium,
      lineHeight: 16,
      color: isDark ? colors.palette.white : colors.palette.black212,
    } as TextStyle,
    ModeSubtitle: {
      fontSize: 10,
      fontFamily: fonts.medium,
      color: colors.palette.gre7A7,
      lineHeight: 16,
    } as TextStyle,
    LottieView: {
      marginTop: -24,
      marginLeft: 10,
    },
    WithdrawModeFeeContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,
    LightGreySmallText: {
      color: colors.palette.greyA6A,
    } as TextStyle,
    LineThrough: {
      textDecorationLine: 'line-through',
      marginRight: 3,
      fontSize: 10,
    },
    BlackMediumText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.medium,
    },
    GreenText: {
      color: isDark ? colors.palette.green65 : colors.palette.green4E,
      fontFamily: fonts.medium,
    },
    FeeText: {
      fontSize: 8,
      alignSelf: 'flex-end',
    },
    SelectedModeSubTextError: {
      color: colors.palette.redD5,
    },
    InstantWithdrawLimitExhaustedMessage: {
      color: isDark ? colors.palette.white : colors.palette.black212,
    },
    WithdrawModeFooterText: {
      flexDirection: 'row',
    },
    FooterMessageValue: {
      fontFamily: fonts.medium,
      marginRight: 2,
    },
    FooterRedMessage: {
      color: colors.palette.redD5,
    },
    FooterGreenMessage: {
      color: colors.palette.green4E,
    },
    FooterMessage: {
      fontSize: 10,
      fontFamily: fonts.medium,
      color: colors.palette.grey373,
      lineHeight: 20,
    },
    WithdrawModeFooter: {
      transform: [{ translateY: -10 }],
      backgroundColor: isDark ? colors.palette.grey373 : colors.palette.black212 + '08',
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      paddingTop: 14,
      paddingBottom: 6,
      zIndex: -1,
      alignItems: 'center',
    } as ViewStyle,
    SelectedModeSubText: {
      fontSize: 10,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.greyD3D : colors.palette.gre7A7,
    } as TextStyle,
  })
