import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ScrollView: {
      flex: 1,
      paddingHorizontal: 16,
    } as ViewStyle,

    HeaderStyle: {
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.blue04,
    },

    ScrollViewContainer: {
      justifyContent: 'space-between',
      flexGrow: 1,
    },

    DetailContainer: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
    } as ViewStyle,
    DetailContainerHeight: {
      height: Device.screenHeight - 350,
    },
    FlashContainer: {
      backgroundColor: colors.palette.grey020,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      padding: 5,
      borderRadius: 8,
    } as ViewStyle,
    Title: {
      fontSize: 20,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
      textAlign: 'center',
      marginTop: 16,
    },
    Amount: {
      fontSize: 20,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
      marginVertical: 8,
    },
    Description: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.greyBDB : colors.palette.gre7A7,
      textAlign: 'center',
      marginTop: 8,
      lineHeight: 20,
      paddingHorizontal: 10
    },

    ViewDetails: {
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center',
      color: isDark ? colors.palette.greyBDB : colors.palette.grey909,
      lineHeight: 20,
      marginRight: 5,
    },

    ViewDetailsContainer: {
      marginVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },

    BreakupParentContainer: {
      // flex: 0.45,
      backgroundColor: isDark ? colors.palette.grey91D : colors.palette.white,
    },
    BreakupContainer: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08',
      // paddingHorizontal: 15,
      paddingVertical: 12,
      borderRadius: 8,
    },
    BreakupTexts: {
      color: isDark ? colors.palette.white : colors.palette.black,
    },
    BreakupDetailTexts: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.black,
    },
    LightGreySmallText: {
      color: colors.palette.greyA6A,
    } as TextStyle,
    BreakupHeaderText: {
      color: colors.palette.grey909,
    },
    BreakupItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 5,
    } as ViewStyle,
    BoldText: {
      fontFamily: fonts.semibold,
      color: isDark ? colors.palette.white : colors.palette.black,
      fontSize: 16
    } as TextStyle,
    TaxContainer: {
      paddingVertical: 8,
    } as ViewStyle,
    LineThrough: {
      textDecorationLine: 'line-through',
      marginRight: 3,
      fontSize: 12
    },
    BlueText: {
      color: colors.palette.blueF7,
    } as TextStyle,
    RedText: {
      color: isDark ? colors.palette.redE1B : colors.palette.redD5,
      fontFamily: fonts.medium
    } as TextStyle,
    GreenText: {
      color: isDark ? colors.palette.green65 : colors.palette.green4E,
    },
    DottedLine: {
      // borderStyle: 'dashed',
      // borderWidth: 1,
      // borderRadius: 1,
      color: isDark ? colors.palette.white03 : colors.palette.black212 + '1A',
      marginVertical: 5,
    } as TextStyle,
    TobePaidContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      // paddingVertical: 10,
    } as ViewStyle,
    BreakupSection: {
      flexDirection: 'row',
      paddingVertical: 14,
      justifyContent: 'space-between',
      marginHorizontal: 10,
    },
    BreakupDivider: {
      borderBottomWidth: 1,
      borderColor: colors.palette.black10,
    },
    BreakupText: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.white : colors.palette.black212,
    },
    BreakupBoldText: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
    },
    BreakupTerms: {
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.palette.redD5,
    },
    RowDirection: {
      flexDirection: 'row',
    } as ViewStyle,
    ActionsContainer: {
      // height: '100%',
      alignItems: 'center',
      paddingTop: 10,
      backgroundColor: isDark ? colors.palette.grey91D : colors.palette.white,
      paddingBottom: 30,
    } as ViewStyle,
    MyTransactionButton: {
      flex: 1,
      padding: 14,
      marginLeft: 10,
      backgroundColor: colors.palette.green0F,
      borderRadius: 8,
      borderWidth: 0,
    },
    BackToHomeButton: {
      flex: 1,
      padding: 14,
      marginRight: 10,
      borderRadius: 8,
      borderColor: isDark ? colors.palette.white15 : colors.palette.black25,
      backgroundColor: colors.transparent,
    },
    BackToHomeTitle: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
    },
    MyTransactionTitle: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: colors.palette.white,
    },
    NeedHelp: {
      fontSize: 14,
      fontFamily: fonts.regular,
      textDecorationLine: 'underline',
      color: isDark ? colors.palette.greyBDB : colors.palette.grey909,
      marginTop: 10,
    },
    LoadingStyle: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 100,
    },
    LottieView: {
      height: 200,
      width: 200,
      position: 'absolute',
      alignSelf: 'center',
      top: -18,
      // alignItems: 'center',
      // alignSelf: 'center',
      // marginVertical: 6,
      // backgroundColor: 'green'
    },
    LottieContainer: {
      // marginVertical: 30,
      marginTop: 40,
      height: 124,
      width: 124,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    },

    CustomLottieView: {
      height: '100%',
      width: '100%',
    } as ViewStyle,

    ImageView: {
      // width: 94,
      // height: 94,
      transform: [{ scale: 1.5 }]
      // position: 'absolute',
    },

    LoadingDescription: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: colors.palette.white,
      textAlign: 'center',
      paddingHorizontal: 20,
      marginTop: 16,
      justifyContent: 'center',
    },
    NumberContainer: {
      backgroundColor: colors.palette.black,
    } as TextStyle,

    Number: {
      fontFamily: fonts.medium,
      color: colors.palette.white,
    } as TextStyle,

    BreakupRowContainer: {
      // marginTop: 15,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    BreakupTitle: {
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
      // fontWeight: '500',
      fontSize: 14,
    } as TextStyle,

    NetWithdrawnAmount: {
      fontFamily: fonts.bold,
    },

    BreakupDescription: {
      width: '75%',
      fontFamily: fonts.medium,
      fontSize: 12,
      color: isDark ? colors.palette.grey79 : colors.palette.gre7A7,
      // fontWeight: '500',
      marginTop: 8,
    } as TextStyle,

    BreakupNote: {
      width: '75%',
      fontFamily: fonts.medium,
      fontSize: 12,
      color: isDark ? colors.palette.red : colors.palette.redA80,
      // fontWeight: '500',
      opacity: 0.6,
      marginTop: 8,
    } as TextStyle,

    SeparatorView3: {
      backgroundColor: colors.palette.black25,
      height: 1,
      // borderRadius: 2,
      marginVertical: 16,
    } as ViewStyle,

    UserInteractionDetailContainer: {
      alignItems: 'center',
      marginTop: 27,
      minHeight: 84,
    },

    EmptyView: {
      height: 30,
    },

    DidYouKnowText: {
      color: isDark ? colors.palette.greyD3D : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium,
      textAlign: 'center',
    } as TextStyle,

    DidYouKnowDetailText: {
      color: isDark ? colors.palette.grey909 : colors.palette.gre7A7,
      fontSize: 14,
      fontFamily: fonts.regular,
      textAlign: 'center',
      marginRight: 2,
    } as TextStyle,

    AmountDetailsContainer: {
      paddingHorizontal: 16,
      paddingVertical: 14,
      marginTop: 40,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.whiteF9,
      borderRadius: 8,
    },

    FlexDirectionRow: {
      flexDirection: 'row',
    },

    StatusTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },

    DotStyle: {
      backgroundColor: isDark ? colors.palette.white : colors.palette.black212,
      padding: 2,
      borderRadius: 10,
      marginHorizontal: 2,
      marginBottom: 5
    },

    AmountTitle: {
      color: colors.palette.grey909,
    },

    PaymentDetails: {
      marginLeft: 60,
    },

    BankName: {
      marginTop: 8,
      fontSize: 14,
      color: isDark ? colors.palette.white : colors.palette.black212,
    },

    AccountNoContainer: {
      marginVertical: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },

    AccountNo: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center',
    },

    AmountDetailsSeparator: {
      marginVertical: 16,
      height: 1,
      width: '100%',
      borderColor: isDark ? colors.palette.white20 : colors.palette.black10,
      borderStyle: 'dashed',
      borderWidth: 1,
    },

    TransactionNumber: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginRight: 4,
    },

    InstantSuccessMessage: {
      position: 'absolute',
      fontSize: 12,
      fontFamily: fonts.bold,
      color: colors.palette.white,
      right: 17,
      top: 4,
      textShadowColor: colors.palette.black10,
      textShadowRadius: 0.5,
      textShadowOffset: { width: 0.5, height: 0.5 },
      fontStyle: 'italic',
    },

    UserInteractionSubTitle: {
      marginTop: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },

    AccountNoDot: {
      fontSize: 20,
      color: isDark ? colors.palette.greyBDB : colors.palette.black00,
      letterSpacing: 2,
    },

    RowCentered: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    JustifyBetween: {
      justifyContent: 'space-between',
    } as ViewStyle,

    TaxesContainer: {
      backgroundColor: isDark ? colors.palette.grey414 : colors.palette.black212 + '08',
      paddingHorizontal: 15,
      paddingVertical: 10,
      marginTop: 4,
      marginHorizontal: 16,
      borderRadius: 4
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

    HorizontalPadding: {
      paddingHorizontal: 15,
    } as ViewStyle,

    TaxesItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 5,
    } as ViewStyle,

    PullDownToRefreshContainer: {
      alignSelf: 'center',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.whiteF9,
      borderRadius: 8,
      paddingHorizontal: 20,
      paddingVertical: 12,
      marginTop: 15,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 50,
    } as ViewStyle,

    PullDownToRefreshText: {
      fontSize: 12,
      color: isDark ? colors.palette.grey909 : colors.palette.gre7A7,
      marginLeft: 4,
    },

    ArrowDown: {
      transform: [{ rotate: '180deg' }],
    },

    HeadingEmptyView: {
      height: 77,
    },

    CopiedText: {
      color: colors.palette.gre7A7,
      fontSize: 12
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
      justifyContent: "center",
      backgroundColor: colors.palette.white,
      paddingVertical: 8,
      paddingHorizontal: 8,
      borderRadius: 8,
      marginTop: 10,
    },
    TdsApplicableIcon: {
      marginRight: 4,

    },
  })
