import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    StripContainer: { backgroundColor: isDark ? colors.palette.black : colors.palette.whiteF8F, paddingHorizontal: 16, paddingVertical: 4 },
    AllBankContainer: { paddingHorizontal: 16, marginTop: -22, marginBottom: 16 },
    ListTitleStyle: {
      fontFamily: fonts.medium,
      fontSize: 14,
      marginBottom: 12,
      marginLeft: 14,
      color: colors.inverseBlackWhiteColor,
      // color: isDark ? colors.palette.grayB7 : colors.inverseBlackWhiteColor,
    },
    ListStyle: { paddingHorizontal: 14 },
    Container: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorLow,
    } as ViewStyle,

    FullFlex: {
      flex: 1,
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
      alignItems: 'center',
    } as ViewStyle,

    SearchInput: {
      flex: 1,
      color: colors.inverseBlackWhiteColor,
    } as ViewStyle,

    BankNameContainer: {
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: colors.inverseWhiteBlackColor,
      borderBottomWidth: 1,
      // borderStyle: 'dashed',
      borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
    } as ViewStyle,

    BankNameContainerSelected: {
      borderColor: colors.palette.blue100,
      borderWidth: 1.5,
      backgroundColor: colors.palette.blue100 + '10',
      paddingHorizontal: 20,
      paddingVertical: 15,
      borderRadius: 8,
    } as ViewStyle,

    BankLabelContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    NameContainer: {
      color: colors.inverseBlackWhiteColor,
    } as TextStyle,

    AbsoluteCenter: {
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2,
      position: 'absolute',
      left: 0,
      right: 0,
      top: Device.tableTabsTop + 40,
      bottom: 0,
    } as ViewStyle,

    AddAmountContainer: {
      height: 50,
      backgroundColor: colors.headerColor,
      flexDirection: 'row',
      paddingHorizontal: 16,
      justifyContent: 'space-between',
      alignItems: 'center',
    } as ViewStyle,

    AddAmountText: {
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.regular,
      color: colors.headerTitleColor,
    } as TextStyle,

    AddAmountValue: {
      fontSize: 18,
      lineHeight: 25,
      fontFamily: fonts.regular,
      color: colors.headerTitleColor,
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
      paddingVertical: 5,
    } as ViewStyle,

    NoteBold: {
      fontFamily: fonts.medium,
      fontSize: 10,
      color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
      paddingHorizontal: 5,
    } as TextStyle,

    Note: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
      marginRight: 15,
      paddingRight: 16,
    } as TextStyle,

    SearchIcon: {
      height: 20,
      width: 20,
      marginRight: 8,
    },

    // BankNameContainerSelected: {
    //   paddingHorizontal: 20,
    //   paddingVertical: 15,
    //   backgroundColor: colors.green,
    //   borderBottomWidth: 1,
    //   // borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
    // },
    ProcessingBreakupContainerNull: {
      height: 10,
    },
    ProcessingBreakupContainer: {
      width: '100%',
      backgroundColor: colors.palette.black212 + '08',
      paddingHorizontal: 14,
      paddingVertical: 8,
    },
    LineSepratorPadding: { paddingHorizontal: 14 },
    LineSeprator: { backgroundColor: colors.palette.black212 + '0D', height: 1, width: '100%' },
    DepositSummaryContianer: { flex: 1, width: '100%' },
    TotalHeading: {
      color: colors.palette.black212,
      fontFamily: fonts.medium,
      fontSize: 14,
    },
    TotalValueWithDiscount: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginLeft: 5,
    },
    LimitedOfferGradientContainer: {
      width: '100%',
      // marginTop: 10,
      paddingBottom: 10,
    },
    LimitedOfferHeadingStyle: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 14,
    },
    LimitedOfferValueStyle: {
      color: colors.palette.green4E,
      fontFamily: fonts.medium,
      fontSize: 14,
      marginLeft: 5,
    },
    ModeText: {
      color: colors.palette.gre7A7,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      flex: 1,
      marginTop: 5,
      marginBottom: 10,
    },
    ProcessingSummaryContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    ProcessingSummaryHeading: {
      color: colors.palette.gre7A7,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      // flex: 1,
    },
    ProcessingSummaryValue: {
      color: colors.palette.gre7A7,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      marginLeft: 5,
    },
    ProcessingSummaryValueNoDiscount: {
      color: colors.palette.gre7A7,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      textDecorationLine: 'line-through',
    },
    DefaultSummaryContainer: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 14,
      marginTop: 10,
    },
    DefaultSummaryHeading: {
      color: colors.palette.black212,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      // flex: 1,
    },
    DefaultSummaryValue: {
      color: colors.palette.black212,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      marginLeft: 5,
    },
    DefaultSummaryValueNoDiscount: {
      color: colors.palette.grey909,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 15,
      textDecorationLine: 'line-through',
    },
    TotalValueWithoutDiscount: {
      color: colors.palette.grey909,
      fontFamily: fonts.medium,
      fontSize: 12,
      textDecorationLine: 'line-through',
    },
    TotalAmountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingBottom: 15,
      paddingTop: 10,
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
      // borderTopWidth: 2,
      backgroundColor: colors.palette.white,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      // shadow
      elevation: 10,
      shadowOffset: { height: -4, width: 4 },
      shadowRadius: 20,
      shadowColor: colors.palette.black212,
    },
    ButtonContainer: {
      width: '100%',
      height: 48,
      paddingHorizontal: 14,
    },
    ButtonStyle: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.palette.blue100,
      borderRadius: 8,
      width: '100%',
      height: '100%',
    },
    ButtonTextStyle: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    },
    FlexGap: {
      flex: 1,
    },

    BottomSpaceSheetClosed: {
      height: 0
    } as ViewStyle,
    BottomSpaceSheetOpenAllBreakupClosed: {
      height: 148
    } as ViewStyle,
    BottomSpaceSheetOpenOnlyProcessingBreakupClosed: {
      height: 246
    } as ViewStyle,
    BottomSpaceSheetAllOpen: {
      height: 324
    } as ViewStyle,

    BottomSpaceSheetOpenAllBreakupClosedWithGst: {
      height: 180
    } as ViewStyle,
    BottomSpaceSheetOpenOnlyProcessingBreakupClosedWithGst: {
      height: 360
    } as ViewStyle,
    BottomSpaceSheetAllOpenWithGst: {
      height: 440
    } as ViewStyle,

  })
