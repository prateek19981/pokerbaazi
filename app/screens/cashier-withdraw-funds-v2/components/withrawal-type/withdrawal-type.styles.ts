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
    TdsText: {
      color: colors.palette.black80,
      fontSize: 10,
      flex: 1,
      lineHeight: 15,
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
    },
    TdsApplicableIcon: {
      marginRight: 4,
    },
    RowCentered: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    JustifyBetween: {
      justifyContent: 'space-between',
    } as ViewStyle,
    UpiMainRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    UpiTextIconRow: {
      flex: 1,
      flexDirection: 'row',
    } as ViewStyle,

    UpiText: {
      color: colors.palette.black212,
      fontWeight: '400',
      fontSize: 14,
    },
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
    UpiContainer: {
      paddingHorizontal: 10,
      paddingVertical: 18,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
      borderRadius: 10,
    } as ViewStyle,
    ModeTitleContainer: {
      flex: 1,
    } as TextStyle,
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
    FlashIcon: {
      width: 20,
      height: 30,
      transform: [{ translateY: -15 }],
    },
    SelectedModeSubText: {
      fontSize: 10,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.greyD3D : colors.palette.gre7A7,
    } as TextStyle,
    SelectedModeSubTextError: {
      color: colors.palette.redD5,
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
    InstantWithdrawLimitExhaustedMessage: {
      color: isDark ? colors.palette.white : colors.palette.black212,
    },
    BreakupContainer: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08',
      paddingVertical: 14,
      marginVertical: 14,
      marginTop: 20,
    },
    TaxesBreakupButton: {
      backgroundColor: isDark ? colors.palette.outerSpace838 : colors.palette.black2120,
      alignSelf: 'baseline',
      borderRadius: 4,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    TaxesBreakupButtonText: {
      color: isDark ? colors.palette.greyF2 : colors.palette.black212,
      fontSize: 12,
      lineHeight: 16,
    },
    BreakupTexts: {
      color: isDark ? colors.palette.white : colors.palette.black,
    },
    BreakupDetailTexts: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.black,
    },
    BreakupHeaderText: {
      color: colors.palette.grey909,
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
    GreenText: {
      color: isDark ? colors.palette.green65 : colors.palette.green4E,
      fontFamily: fonts.medium,
    },
    DottedLine: {
      color: isDark ? colors.palette.white03 : colors.palette.black212 + '1A',
    } as TextStyle,
    WithdrawModeContainer: {
      padding: 2,
      borderRadius: 12,
    } as ViewStyle,
    WithdrawMode: {
      marginHorizontal: 15,
      marginVertical: 4,
    } as ViewStyle,
    RecommendedContainer: {
      borderTopLeftRadius: 6,
      borderTopRightRadius: 6,
      paddingHorizontal: 8,
      paddingTop: 3,
      paddingBottom: 15,
      alignSelf: 'baseline',
      transform: [{ translateY: 12 }],
    } as ViewStyle,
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
    WithdrawModeFeeContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,
    LightGreySmallText: {
      color: colors.palette.greyA6A,
    } as TextStyle,
    FeeText: {
      fontSize: 8,
      alignSelf: 'flex-end',
    },
    LineThrough: {
      textDecorationLine: 'line-through',
      marginRight: 3,
      fontSize: 10,
    },
    LineThroughBreakupDetail: {
      textDecorationLine: 'line-through',
      marginRight: 3,
    },
    BoldText: {
      fontFamily: fonts.semibold,
      color: isDark ? colors.palette.white : colors.palette.black,
      fontSize: 16,
    } as TextStyle,
    TaxContainer: {
      paddingVertical: 8,
    } as ViewStyle,
    BreakupItemContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      paddingVertical: 10,
    } as ViewStyle,
    TaxesItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 5,
    } as ViewStyle,
    TobePaidContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 10,
    } as ViewStyle,
    RecommendedText: {
      fontSize: 10,
      color: colors.palette.white,
    } as TextStyle,
    TaxesContainer: {
      backgroundColor: isDark ? colors.palette.grey414 : colors.palette.black212 + '08',
      paddingHorizontal: 15,
      paddingVertical: 10,
      marginTop: 4,
      marginHorizontal: 16,
      borderRadius: 4,
    } as ViewStyle,
    HorizontalPadding: {
      paddingHorizontal: 15,
    } as ViewStyle,
    Rotate180: {
      transform: [{ rotate: '180deg' }],
    },
    LottieView: {
      marginTop: -24,
      marginLeft: 10,
    },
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
    BlackMediumText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.medium,
    },
  })
