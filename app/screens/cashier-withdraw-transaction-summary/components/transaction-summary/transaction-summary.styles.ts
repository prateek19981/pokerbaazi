import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ScrollView: {
      flex: 1,
      paddingHorizontal: 16
    } as ViewStyle,

    HeaderStyle: {
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.blue04
    },

    ScrollViewContainer: {
      justifyContent: 'space-between',
      flexGrow: 1
    },

    DetailContainer: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white
    } as ViewStyle,
    DetailContainerHeight: {
      height: Device.screenHeight - 350
    },
    FlashContainer: {
      backgroundColor: colors.palette.grey020,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      padding: 5,
      borderRadius: 8
    } as ViewStyle,
    Title: {
      fontSize: 20,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
      textAlign: 'center',
      marginTop: 16
    },
    Amount: {
      fontSize: 20,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
      marginVertical: 8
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
      marginRight: 5
    },

    ViewDetailsContainer: {
      marginVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },

    BreakupSection: {
      flexDirection: 'row',
      paddingVertical: 14,
      justifyContent: 'space-between',
      marginHorizontal: 10
    },
    BreakupDivider: {
      borderBottomWidth: 1,
      borderColor: colors.palette.black10
    },
    BreakupText: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.white : colors.palette.black212
    },
    BreakupBoldText: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212
    },
    BreakupTerms: {
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.palette.redD5
    },
    RowDirection: {
      flexDirection: 'row'
    } as ViewStyle,
    ActionsContainer: {
      alignItems: 'center',
      paddingTop: 10,
      backgroundColor: isDark ? colors.palette.grey91D : colors.palette.white,
      paddingBottom: 30
    } as ViewStyle,
    MyTransactionButton: {
      flex: 1,
      padding: 14,
      marginLeft: 10,
      backgroundColor: colors.palette.green0F,
      borderRadius: 8,
      borderWidth: 0
    },
    BackToHomeButton: {
      flex: 1,
      padding: 14,
      marginRight: 10,
      borderRadius: 8,
      borderColor: isDark ? colors.palette.white15 : colors.palette.black25,
      backgroundColor: colors.transparent
    },
    BackToHomeTitle: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212
    },
    MyTransactionTitle: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: colors.palette.white
    },
    NeedHelp: {
      fontSize: 14,
      fontFamily: fonts.regular,
      textDecorationLine: 'underline',
      color: isDark ? colors.palette.greyBDB : colors.palette.grey909,
      marginTop: 10
    },
    LoadingStyle: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 100
    },
    LottieView: {
      height: 200,
      width: 200,
      position: 'absolute',
      alignSelf: 'center',
      top: -18
    },
    LottieContainer: {
      marginTop: 40,
      height: 124,
      width: 124,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center'
    },

    CustomLottieView: {
      height: '100%',
      width: '100%'
    } as ViewStyle,

    ImageView: {
      transform: [{ scale: 1.5 }]
    },

    LoadingDescription: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: colors.palette.white,
      textAlign: 'center',
      paddingHorizontal: 20,
      marginTop: 16,
      justifyContent: 'center'
    },
    NumberContainer: {
      backgroundColor: colors.palette.black
    } as TextStyle,

    Number: {
      fontFamily: fonts.medium,
      color: colors.palette.white
    } as TextStyle,

    BreakupRowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    } as ViewStyle,

    BreakupTitle: {
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14
    } as TextStyle,

    NetWithdrawnAmount: {
      fontFamily: fonts.bold
    },

    BreakupDescription: {
      width: '75%',
      fontFamily: fonts.medium,
      fontSize: 12,
      color: isDark ? colors.palette.grey79 : colors.palette.gre7A7,
      marginTop: 8
    } as TextStyle,

    BreakupNote: {
      width: '75%',
      fontFamily: fonts.medium,
      fontSize: 12,
      color: isDark ? colors.palette.red : colors.palette.redA80,
      opacity: 0.6,
      marginTop: 8
    } as TextStyle,

    SeparatorView3: {
      backgroundColor: colors.palette.black25,
      height: 1,
      marginVertical: 16
    } as ViewStyle,

    UserInteractionDetailContainer: {
      alignItems: 'center',
      marginTop: 27,
      minHeight: 84
    },

    EmptyView: {
      height: 30
    },

    DidYouKnowText: {
      color: isDark ? colors.palette.greyD3D : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium,
      textAlign: 'center'
    } as TextStyle,

    DidYouKnowDetailText: {
      color: isDark ? colors.palette.grey909 : colors.palette.gre7A7,
      fontSize: 14,
      fontFamily: fonts.regular,
      textAlign: 'center',
      marginRight: 2
    } as TextStyle,

    AmountDetailsContainer: {
      paddingHorizontal: 16,
      paddingVertical: 14,
      marginTop: 40,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.whiteF9,
      borderRadius: 8
    },

    FlexDirectionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between'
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
      marginBottom: 5,
      color: colors.palette.grayB9,
      fontSize: 10
    },

    AmountTitle: {
      color: colors.palette.grey909
    },

    PaymentDetails: {
      marginLeft: 20,
      maxWidth: '50%',
      minWidth: '40%'
    },

    BankName: {
      flex: 1,
      overflow: 'hidden',
      marginTop: 8,
      fontSize: 14,
      color: isDark ? colors.palette.white : colors.palette.black212
    },

    AccountNoContainer: {
      marginVertical: 4,
      flexDirection: 'row',
      alignItems: 'center'
    },

    AccountNo: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center',
      overflow: 'hidden'
    },

    AmountDetailsSeparator: {
      marginVertical: 16,
      height: 1,
      width: '100%',
      borderColor: isDark ? colors.palette.white20 : colors.palette.black10,
      borderStyle: 'dashed',
      borderWidth: 1
    },

    TransactionNumber: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginRight: 4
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
      fontStyle: 'italic'
    },

    UserInteractionSubTitle: {
      marginTop: 4,
      flexDirection: 'row',
      alignItems: 'center'
    },

    AccountNoDot: {
      fontSize: 20,
      color: isDark ? colors.palette.greyBDB : colors.palette.black00,
      letterSpacing: 2
    },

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
      marginBottom: 50
    } as ViewStyle,

    PullDownToRefreshText: {
      fontSize: 12,
      color: isDark ? colors.palette.grey909 : colors.palette.gre7A7,
      marginLeft: 4
    },

    ArrowDown: {
      transform: [{ rotate: '180deg' }]
    },

    HeadingEmptyView: {
      height: 77
    },

    CopiedText: {
      color: colors.palette.gre7A7,
      fontSize: 12
    },

    TdsBonusStyle: {
      marginHorizontal: -16,
      marginBottom: -14,
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
      paddingVertical: 12
    },
    TdsPrimaryTextStyle: {
      fontSize: 14,
      lineHeight: 17
    }
  })
