import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    LineContainer: { marginHorizontal: 16 },
    GreyLine: { width: '100%', height: 1, backgroundColor: isDark ? colors.palette.white1A : colors.palette.black0D },
    CaretIconStyle: { color: isDark ? colors.palette.gre7A7 : colors.palette.greyA2 },
    ShowProcessingText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 16,
      marginRight: 3
    },
    ShowProcessingContainer: {
      height: 24,
      borderRadius: 4,
      paddingHorizontal: 11,
      marginBottom: 9,
      marginLeft: 13,
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08'
    },
    ListTitleStyle: {
      fontFamily: fonts.medium,
      fontSize: 14,
      marginBottom: 12,
      marginLeft: 14
    },
    ListStyle: { paddingHorizontal: 14 },
    Container: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorLow
    } as ViewStyle,

    FullFlex: {
      flex: 1
    } as ViewStyle,

    SearchBoxContainer: {
      backgroundColor: colors.inverseWhiteBlackColor,
      marginVertical: 20,
      marginHorizontal: 12,
      padding: 10,
      flexDirection: 'row',
      borderColor: colors.palette.greyA6A,
      borderWidth: 0.4,
      borderRadius: 8,
      height: 48,
      alignItems: 'center'
    } as ViewStyle,

    SearchInput: {
      flex: 1,
      color: colors.inverseBlackWhiteColor
    } as ViewStyle,

    BankNameContainer: {
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: colors.inverseWhiteBlackColor,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB
    } as ViewStyle,

    BankNameContainerSelected: {
      borderColor: colors.palette.blue100,
      borderWidth: 1,
      backgroundColor: colors.palette.blue100 + '10',
      paddingHorizontal: 20,
      paddingVertical: 15,
      borderRadius: 8
    } as ViewStyle,

    BankLabelContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    } as ViewStyle,

    GstPaidContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 6,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      marginTop: -5,
      overflow: 'visible'
    } as ViewStyle,

    GstPaidText: {
      color: colors.palette.green4E,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginHorizontal: 4
    } as TextStyle,

    NameContainer: {
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    AbsoluteCenter: {
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2,
      position: 'absolute',
      left: 0,
      right: 0,
      top: Device.tableTabsTop + 40,
      bottom: 0
    } as ViewStyle,

    AddAmountContainer: {
      height: 50,
      backgroundColor: colors.headerColor,
      flexDirection: 'row',
      paddingHorizontal: 16,
      justifyContent: 'space-between',
      alignItems: 'center'
    } as ViewStyle,

    AddAmountText: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.regular,
      color: colors.headerTitleColor
    } as TextStyle,

    AddAmountValue: {
      fontSize: 18,
      lineHeight: 25,
      fontFamily: fonts.regular,
      color: colors.headerTitleColor
    } as TextStyle,

    NoteContainer: {
      flexDirection: 'row',
      paddingHorizontal: 5,
      marginTop: 7,
      backgroundColor: isDark ? colors.palette.grey41 : colors.palette.greyF1,
      borderLeftWidth: 2,
      borderLeftColor: colors.palette.goldFB,
      borderRadius: 2,
      alignItems: 'center',
      paddingVertical: 5
    } as ViewStyle,

    NoteBold: {
      fontFamily: fonts.medium,
      fontSize: 10,
      color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
      paddingHorizontal: 5
    } as TextStyle,

    Note: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
      marginRight: 15,
      paddingRight: 16
    } as TextStyle,

    SearchIcon: {
      height: 20,
      width: 20,
      marginRight: 8
    },
    ProcessingBreakupContainerNull: {
      height: 10
    },
    ProcessingBreakupMargin: { marginHorizontal: 13 },
    ProcessingBreakupContainer: {
      width: '100%',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08',
      borderRadius: 4,
      marginBottom: 8,
      paddingHorizontal: 13,
      paddingVertical: 8
    },
    LineSepratorPadding: { paddingHorizontal: 14 },
    LineSeprator: { backgroundColor: colors.palette.black212 + '0D', height: 1, width: '100%' },
    DepositSummaryContianer: { flexGrow: 1, width: '100%' },
    TotalHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginRight: 5
    },
    TotalValueWithDiscount: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginLeft: 5
    },
    LimitedOfferGradientContainer: {
      width: '100%',
      paddingBottom: 10,
      paddingTop: 7
    },
    LimitedOfferHeadingStyle: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 12
    },
    LimitedOfferValueStyle: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginLeft: 5
    },
    ModeText: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.greyBDB,
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 13,
      marginTop: 5,
      marginBottom: 10
    },
    ProcessingSummaryContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    ProcessingSummaryHeading: {
      color: colors.palette.gre7A7,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15
    },
    ProcessingSummaryValue: {
      color: isDark ? colors.palette.grey909 : colors.palette.gre7A7,
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 16,
      marginLeft: 5
    },
    ProcessingSummaryValueNoDiscount: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.grey909,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      textDecorationLine: 'line-through'
    },
    ProcessingFeeContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 14,
      marginVertical: 8
    },
    DefaultSummaryContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 14,
      marginVertical: 5
    },
    DefaultSummaryContainerWithoutRow: {
      width: '100%',
      paddingHorizontal: 14,
      marginVertical: 5
    },
    RowSpaceBetween: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    CaretRight: { marginRight: 5 },
    CaretRightDiff: { marginLeft: 17 },
    DefaultSummaryHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.regular,
      fontSize: 12,
      marginRight: 5
    },
    MarginNone: {
      marginRight: 0
    },
    SubText: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.greyBDB,
      fontFamily: fonts.regular,
      fontSize: 10
    },
    DefaultSummaryValue: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 15,
      marginLeft: 5
    },
    DefaultSummaryValueBold: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 14,
      lineHeight: 15,
      marginLeft: 5
    },
    DefaultSummaryValueNoDiscount: {
      color: colors.palette.grey909,
      fontFamily: fonts.medium,
      fontSize: 12,
      textDecorationLine: 'line-through'
    },
    FreeText: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginLeft: 5
    },
    TotalValueWithoutDiscount: {
      color: colors.palette.grey909,
      fontFamily: fonts.medium,
      fontSize: 12,
      textDecorationLine: 'line-through'
    },
    TotalAmountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingBottom: 15,
      paddingTop: 10
    },
    SheetContainer: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 100,
      width: '100%',
      paddingBottom: 12 + 22, // bottom bar ios
      paddingTop: 5,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      // shadow
      borderRadius: 6,
      ...(isDark ? { borderWidth: 1, borderBottomWidth: 0, borderColor: colors.palette.grey373 } : {}),
      backgroundColor: isDark ? colors.palette.green101 : colors.cardViewBackgroundColor,
      elevation: 25,
      shadowColor: isDark ? colors.palette.white : colors.shadowColor,
      shadowOpacity: 0.5,

      ...(Device.isIOS
        ? {
          shadowOffset: {
            width: 0,
            height: 0
          },
          shadowOpacity: 0.1,
          shadowRadius: 16
        }
        : {})
    } as ViewStyle,
    ButtonContainer: {
      width: '100%',
      height: 48,
      paddingHorizontal: 14
    },
    ButtonStyle: {
      flexDirection: 'row',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.palette.blue100,
      borderRadius: 8,
      width: '100%',
      height: '100%'
    },
    ButtonStyleDisabled: {
      flexDirection: 'row',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A,
      borderRadius: 8,
      width: '100%',
      height: '100%'
    },
    ButtonTextStyle: {
      marginLeft: 5,
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14
    },
    FlexGap: {
      flex: 1
    },
    InfoIconContainer: {
      height: 16,
      width: 16
    },
    HeartLottie: {
      height: 12,
      width: 25,
      position: 'absolute',
      transform: [{ scale: 2.3 }]
    },
    HurrayLottie: {
      height: 12,
      width: 42,
      position: 'absolute',
      transform: [{ scale: 2 }, { rotate: '30deg' }, { translateY: -1 }]
    },

    TaxComputationIndex: {
      backgroundColor: isDark ? colors.palette.blueCC : colors.palette.cyan186,
      borderRadius: 6,
      width: 16,
      height: 16,
      // marginHorizontal: 4,
      justifyContent: 'center',
      alignItems: 'center'
    },

    TaxComputationIndexText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 10
    },

    Row: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    AicLogoContainer: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    AicIcon: {
      width: 12,
      height: 14,
      marginRight: 4
    },
    AicText: {
      color: colors.palette.goldAE,
      fontSize: 12,
      lineHeight: 15,
      fontFamily: fonts.bold
    } as TextStyle,

    FullAmountBox: {
      backgroundColor: colors.cardViewBackgroundColor,
      borderTopRightRadius: 16,
      borderTopLeftRadius: 16,
      paddingTop: 17
    },

    TopContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingBottom: 6,
      paddingHorizontal: 16
    } as ViewStyle,

    LeftContent: {
      flexDirection: 'row',
      gap: 8
    } as ViewStyle,

    PBWalletBalance: {
      flexDirection: 'row'
    } as ViewStyle,

    TextStyle1: {
      fontFamily: fonts.semibold,
      fontSize: 12,
      lineHeight: 15
    } as TextStyle,

    TextStyle2: {
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 12,
      color: colors.palette.gre7A7
    } as TextStyle,
    TextStyle3: {
      fontFamily: fonts.semibold,
      fontSize: 14,
      lineHeight: 14
    } as TextStyle,
    IconStyles: {
      height: 16,
      width: 16
    },
    BreakUpContainer: {
      gap: 4
    },
    WalletAmountText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.regular,
      fontSize: 14
    }
  })
