import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { CustomImageStyle } from '@components'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Flex1: {
      flex: 1,
    } as ViewStyle,
    Flex: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
    } as ViewStyle,
    FlexDirectionRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    SettingsIconContainer: {
      padding: 5,
    },
    SettingsPendingIconContainer: {
      height: '100%',
    },
    HeaderSettingsIconBackgroundColor: {
      backgroundColor: isDark ? colors.palette.black212 : colors.palette.blue54
    },
    WithdrawSettingsNoteContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 10,
      backgroundColor: isDark ? colors.palette.brown4A : colors.palette.yellowE6,
    },
    PendingIcon: {
      height: 19.2,
      width: 19.2,
    },
    WithdrawSettingsNote: {
      fontSize: 12,
      color: isDark ? colors.palette.white : colors.palette.black212
    },
    WithdrawSettingsNoteBox: {
      marginLeft: 8,
      flex: 1,
    },
    WithdrawSettingsNoteSubTitle: {
      fontSize: 10,
      color: colors.palette.gre7A7
    },
    SettingsArrowContainer: {
      marginRight: 10
    } as ViewStyle,

    WithdrawLimitContainer: {
      paddingTop: 7,
      marginTop: 3
    },

    WithdrawLimitTrinagleContainer: {
      position: 'absolute',
      left: 40,
      top: -7,
      width: 14,
      height: 7,
    },

    WithdrawLimitTriangle: {
      width: 14,
      height: 7,
      backgroundColor: colors.palette.transparent,
      borderStyle: "solid",
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 7,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC,
    },

    WithdrawLimitTriangleInside: {
      width: 14,
      height: 7,
      zIndex: 1,
      backgroundColor: colors.palette.transparent,
      borderStyle: "solid",
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 7,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      marginTop: -5,
      borderBottomColor: isDark ? colors.palette.red2b : colors.palette.white,
    },

    TriangleContainer: {
      position: 'absolute',
      right: 30,
      top: -10,
      width: 14,
      height: 7
    },

    Triangle: {
      width: 14,
      height: 7,
      backgroundColor: colors.palette.transparent,
      borderStyle: "solid",
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 10,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.brown62 : colors.palette.pinkE1,
    },

    TriangleInside: {
      width: 14,
      height: 7,
      zIndex: 1,
      backgroundColor: colors.palette.transparent,
      borderStyle: "solid",
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 10,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.brown4A : colors.palette.whiteF6,
      marginTop: -8
    },

    MarginTop: {
      marginTop: 10
    },

    WithdrawLimitsPopup: {
      paddingHorizontal: -20,
      marginHorizontal: -20,
      width: '100%',
      marginBottom: 20,
      marginTop: 16
    },

    WithdrawLimitNote: {
      color: isDark ? colors.palette.greyF2 : colors.palette.greyFC,
      marginBottom: 20,
      marginHorizontal: 4,
      lineHeight: 20
    },

    WithdrawLimitsTableContainer: {
    },

    IntroducingContainer: {
      padding: 6,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    } as ViewStyle,
    IntroducingText: {
      color: colors.palette.white,
      fontFamily: fonts.regular,
      fontSize: 12,
      paddingHorizontal: 8,
    } as TextStyle,
    IntroducingSubText: {
      fontFamily: fonts.semibold,
    } as TextStyle,
    WithdrawableBalanceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
    } as ViewStyle,
    WithdrawableBalance: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      fontSize: 18,
      fontFamily: fonts.medium,
    },
    WithdrawalAvailableBalanceText3: {
      color: isDark ? colors.palette.grey909 : colors.palette.black80,
      fontFamily: fonts.regular,
      marginRight: 4,
    } as TextStyle,
    ProgressContainer: {
      alignSelf: 'center',
      marginBottom: 20,
    } as ViewStyle,
    Progress: {
      backgroundColor: isDark ? colors.palette.blueF7 : colors.palette.blue2FF,
    } as ViewStyle,
    SectionContainer: {
      paddingVertical: 8,
    } as ViewStyle,
    OthersSectionContainer: {
      paddingVertical: 8,
      alignSelf: 'baseline',
    } as ViewStyle,
    SectionUnderlined: {
      borderBottomWidth: 1,
      borderBottomColor: isDark ? colors.palette.white15 : colors.palette.black10,
      paddingVertical: 8,
    } as ViewStyle,
    SectionHeading: {
      color: isDark ? colors.palette.greyD3D : colors.palette.black80,
      fontSize: 12,
    } as TextStyle,
    SectionBoldText: {
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlignVertical: 'center',
      alignSelf: 'center',
      alignItems: 'center',
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,
    WithdrawalAvailableBalance: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,
    WithdrawInputContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      paddingHorizontal: 5,
      paddingVertical: 10,
      paddingTop: 5,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue733
    } as ViewStyle,
    WithdrawErrorText: {
      color: colors.palette.redD5,
      fontSize: 12,
      paddingHorizontal: 10,
    },
    WithdrawNoteText: {
      color: colors.palette.redF27,
      fontSize: 12,
      paddingHorizontal: 10,
    },
    WithdrawInput: {
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      borderWidth: 1,
      borderColor: colors.palette.blue733,
      padding: 14,
      borderRadius: 8,
      marginBottom: 0
    } as ViewStyle,
    placeHolderStyle: {
      fontSize: 20,
      fontFamily: fonts.regular,
      marginTop: Device.OS === "android" ? 10 : 14,
      paddingHorizontal: 14,
      color: colors.palette.grey909
    } as TextStyle,
    InputStyle: {
      fontSize: 20,
      fontFamily: fonts.semibold,
    } as TextStyle,
    WithdrawalInputBoxContainer: {
      marginVertical: 14,
      borderTopLeftRadius: 18,
      borderTopRightRadius: 18,
      borderWidth: 2,
      borderColor: isDark ? colors.palette.transparent : colors.palette.blue733,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
      borderRadius: 16,
      paddingBottom: 4,
    } as ViewStyle,
    ProceedButton: {
      padding: 14,
      margin: 14,
      borderRadius: 8,
      backgroundColor: colors.palette.green0F,
    } as ViewStyle,

    DisabledProceedButton: {
      padding: 14,
      margin: 14,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A,
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,

    DisabledProceedButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,

    ButtonContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    CenteredRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    CenteredRowWithFlex: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: 1
    } as ViewStyle,
    ChangeText: {
      fontSize: 12,
      color: colors.palette.blue100,
      fontFamily: fonts.medium
    } as TextStyle,
    InvalidBankAccountContainer: {
      paddingVertical: 4,
      backgroundColor: colors.palette.red213,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },
    InvalidBankAccountText: {
      color: colors.palette.redD5,
      marginLeft: 8,
      fontSize: 12
    },
    InfoIcon: {
      width: 16,
      height: 16,
      color: colors.palette.greyA6A,
    } as ViewStyle,
    SimpleText: {
      color: isDark ? colors.palette.greyA6A : colors.palette.black80,
    } as TextStyle,
    CommonPadding: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    } as ViewStyle,
    UpiBannerContainer: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyF3F,
      paddingVertical: 16,
    } as TextStyle,

    UpiIconContainer: {
      borderWidth: 1,
      paddingVertical: 16,
      paddingHorizontal: 4,
      borderRadius: 8,
      borderColor: isDark ? colors.palette.black80 : colors.palette.greyA6A
    },
    BankIconContainer: {
      borderWidth: 1,
      borderRadius: 8,
      width: 48,
      height: 48,
      borderColor: isDark ? colors.palette.black80 : colors.palette.black15,
      alignItems: 'center',
      justifyContent: 'center'
    },

    UpiHeadingContainer: {
      marginLeft: 14
    },
    UpiTitle: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      lineHeight: 22,
      fontFamily: fonts.medium
    },
    UpiSubTitle: {
      marginRight: 4,
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      fontSize: 12,
      textAlign: 'center',
    },
    UpiBannerText: {
      color: isDark ? colors.palette.white : colors.palette.black,
      paddingHorizontal: 10,
    } as TextStyle,
    PaymentModeContainer: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.grey8F9,
      paddingVertical: 8
    } as ViewStyle,
    DisableState: {
      opacity: 0.4
    },
    ModeTitle: {
      flex: 1,
      color: isDark ? colors.palette.white : colors.palette.black,
      lineHeight: 22,
      marginHorizontal: 10
    },
    Divider: {
      padding: 0.4,
      backgroundColor: isDark ? colors.palette.white20 : colors.palette.white,
    } as ViewStyle,
    DividerMargin: {
      marginVertical: 10,
      backgroundColor: isDark ? colors.palette.grey373 : colors.palette.grey9FD,
    },
    AccountNoContainer: {
      marginVertical: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },
    AccountNo: {
      marginRight: 4,
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlign: 'center',
    },
    AccountNoDot: {
      fontSize: 20,
      color: isDark ? colors.palette.greyBDB : colors.palette.black00,
      letterSpacing: 2,
    },
    HeaderStyle: {
      borderBottomWidth: 0,
      paddingHorizontal: 21,
      borderBottomColor: Device.isSchool ? colors.palette.grey4E4 : colors.palette.white,
      paddingTop: Device.statusBarHeight,
      height: (Device.isIOS ? 44 : 50) + Device.statusBarHeight,
    } as ViewStyle,
    AbsoluteCenter: {
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      elevation: 7,
    } as ViewStyle,
    SupportMailText: {
      color: colors.palette.blue67,
      fontFamily: fonts.medium,
    } as TextStyle,
    LottieContainer: {
      height: 20,
      width: 20,
    } as ViewStyle,
    PopUpContent: {
      paddingHorizontal: 15,
      paddingBottom: 2,
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 10,
    } as ViewStyle,

    DeductionScrollView: {
      maxHeight: 0.6 * Device.screenHeight
    },
    LeftTextStatus: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
    } as TextStyle,
    BoldText: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      fontFamily: fonts.medium
    } as TextStyle,
    SemiBoldText: {
      fontFamily: fonts.semibold,
      lineHeight: 26
    },
    DeductionSubtitle: {
      color: isDark ? colors.palette.white : colors.palette.black00,
    } as TextStyle,
    DetailsView: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', paddingBottom: 20 },
    PopUpRightContent: { width: '95%', paddingTop: 2 },
    TableView: {
      paddingTop: 15,
    },
    PopUpRowView: { flexDirection: 'row' },
    PopUpFirstColumnBoxView: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.grey,
      width: '50%',
      borderWidth: 0.5,
      padding: 5,
    },
    PopUpFirstColumnText: {
      color: colors.palette.black,
      alignSelf: 'center',
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.medium,
    },
    PopUpSecondColumn: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.grey,
      width: '50%',
      borderWidth: 0.5,
      padding: 5,
    },
    PopUpSecondColumnText: {
      color: colors.palette.black,
      alignSelf: 'center',
      fontSize: 10,
      lineHeight: 15,
    },
    PopUpFirstColumnHeader: {
      backgroundColor: colors.palette.green22,
      width: '50%',
      borderTopLeftRadius: 4,
      padding: 5,
    },
    PopUpSecondColumnHeader: {
      backgroundColor: colors.palette.redC5,
      width: '50%',
      borderTopRightRadius: 4,
      padding: 5,
    },
    PopUpHeaderText: {
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.medium,
      alignSelf: 'center',
    },
    Wrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center'
    },
    ButtonIconPosition: {
      marginLeft: 6,
    } as ViewStyle,

    ButtonTextContainer: {
      marginLeft: 10,
      flexDirection: 'column',
      flex: 1,
    } as ViewStyle,
    SmallCardView: {
      marginBottom: 10,
      paddingHorizontal: 10,
      paddingVertical: 16,
      marginHorizontal: 15
    } as ViewStyle,
    OtherGreyStaticText: {
      color: isDark ? colors.palette.white : colors.palette.blue67,
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.regular,
    } as TextStyle,
    OtherGreySubText: {
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.regular,
    } as TextStyle,
    ArrowContainer: {
      width: 18,
      height: 24,
      justifyContent: 'center',
    } as ViewStyle,
    Arrow: {
      borderColor: colors.palette.greyA2,
      borderTopWidth: 0,
      borderRightWidth: 2,
      borderBottomWidth: 2,
      marginRight: 22,
      padding: 5,
      borderLeftWidth: 0,
      transform: [{ rotate: '-45deg' }],
    } as ViewStyle,
    WithdrawalCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center'
    },
    FooterImage: {
      width: 222,
      height: 47,
      alignSelf: 'center',
      marginVertical: 30,
    } as CustomImageStyle,
    PaddingBottom: {
      height: 100,
    } as ViewStyle,

    OthersSection: {
      paddingTop: 24,
      backgroundColor: colors.screenBackgroundColorHigh
    },
    DailyLimitContainer: {
      marginTop: 4,
      marginBottom: 8,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.lightOrange15 : colors.palette.gold0EB,
      paddingVertical: 10,
      paddingHorizontal: 16
    },
    LinkUpiTileContianer: {
      paddingVertical: 18
    },
    OtherSectionsIconContainer: {
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.greyF3C : colors.palette.grey9FD,
      marginLeft: 6,
      padding: 10,
      paddingHorizontal: 12
    },

    RightIcon: {
      transform: [{ rotate: '90deg' }]
    },

    WithdrawLimitValidationContainer: {
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.red2b : colors.palette.white,
      borderColor: isDark ? colors.palette.brown64 : colors.palette.orange249,
      borderWidth: 1,
      marginHorizontal: 10,
      marginBottom: 5,
      flexDirection: 'row',
      alignItems: 'center'
    },

    WithdrawLimitActionText: {
      color: colors.palette.blueF7,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginRight: 4
    },

    WithdrawLimitValidationText: {
      fontSize: 12,
      color: isDark ? colors.palette.white : colors.palette.black212,
      marginRight: 8,
      flex: 1
    },

    WithdrawLimitLowCountBorder: {
      borderWidth: 1,
      borderColor: colors.palette.orange249,
    },

    WithdrawLimitExhaustedBorder: {
      borderWidth: 1,
      borderColor: colors.palette.redEC,
    },

    WithdrawLimitExhaustedBorderBottom: {
      borderBottomColor: colors.palette.redEC,
    },
    TDSAlertRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 16,
      marginTop: 16,
      borderWidth: 1,
      borderColor: colors.palette.red242,
      paddingVertical: 10,
      paddingHorizontal: 10,
      borderRadius: 8,
      backgroundColor: colors.cardViewBackgroundColor
    },

    TDSNudgeAmount: {
      color: colors.palette.redF27,
      fontFamily: fonts.medium
    },

    TdsButtonTextContainer: {
      marginLeft: 20,
      justifyContent: 'center',
      flex: 1,
    },

    CardIconOffset: {
      height: 48,
      width: 48,
    },

    TdsOtherGreyStaticText: {
      color: colors.customButtonTextColor,
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.regular,
      marginBottom: 2,
    } as TextStyle,

    TdsOtherGreySubText: {
      color: colors.palette.grey646,
      fontSize: 10,
      lineHeight: 12,
      fontFamily: fonts.regular,
    } as TextStyle,
  })
