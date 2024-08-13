import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorLow
    } as ViewStyle,

    OfferContainer: {
      backgroundColor: colors.palette.white,
      flexGrow: 2,
      maxHeight: 500,
      marginBottom: 10
    } as ViewStyle,

    CenterFlex: {
      flex: 1,
      justifyContent: 'center',
      alignSelf: 'center',
      backgroundColor: colors.palette.greyDF,
      height: 200
    } as ViewStyle,

    ReferenceCard: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 20,
      paddingBottom: 15,
      width: Device.screenWidth - 30,
      marginBottom: 15
    } as ViewStyle,

    PaymentInfoContainer: {
      width: Device.screenWidth - 30,
      marginBottom: 15,
      paddingHorizontal: 11,
      paddingVertical: 7
    } as ViewStyle,

    InfoWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 8
    } as ViewStyle,

    Border: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.palette.greyA2
    } as ViewStyle,

    Title: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 14,
      color: colors.palette.greyFC
    } as TextStyle,

    Value: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 14,
      color: colors.palette.black933
    } as TextStyle,

    IdText: {
      marginTop: 8,
      fontFamily: fonts.medium,
      fontSize: 12,
      lineHeight: 17,
      color: colors.palette.blue67
    } as TextStyle,

    PendingText: {
      marginTop: 3,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 14,
      color: colors.palette.whiteAD,
      marginHorizontal: 50,
      textAlign: 'center'
    } as TextStyle,

    CustomLottieView: {
      height: Device.horizontalScale(280),
      width: Device.horizontalScale(280)
    } as ViewStyle,

    ButtonWrapper: {
      marginBottom: Device.verticalScale(40),
      marginHorizontal: 30
    } as ViewStyle,

    SuccessInfoContainer: {
      backgroundColor: colors.palette.white,
      padding: 16,
      paddingTop: 32,
      borderTopWidth: 1,
      borderTopColor: colors.palette.greyD3D
    } as ViewStyle,

    DataFieldWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    } as ViewStyle,

    StartPlayingButton: {
      height: 35,
      backgroundColor: colors.palette.blue67,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    BonusText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      lineHeight: 17,
      color: colors.palette.green65
    } as TextStyle,

    BonusDefineText: {
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 17,
      color: colors.palette.grey909,
      marginBottom: 30,
      marginTop: 8
    } as ViewStyle,

    TotalText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      lineHeight: 17,
      color: colors.palette.grey64
    } as ViewStyle,

    AmountText: {
      fontFamily: fonts.semibold,
      fontSize: 24,
      color: isDark ? colors.palette.white : colors.palette.black212
    } as TextStyle,

    AmountSubText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      lineHeight: 20,
      color: isDark ? colors.palette.white : colors.palette.black212,
      marginVertical: 4
    } as TextStyle,

    StartPlayingText: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.white
    } as TextStyle,

    LobbyButton: {
      height: 35,
      backgroundColor: colors.palette.transparent,
      borderWidth: 1,
      borderColor: colors.palette.blue67,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    LeftSpace: {
      marginLeft: 12
    } as ViewStyle,

    LobbyButtonText: {
      fontFamily: fonts.regular,
      fontSize: 12,
      color: colors.palette.blue67
    } as TextStyle,

    ErrorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.screenBackgroundColorLow
    } as ViewStyle,

    RetryButtonContainer: {
      paddingVertical: 14,
      paddingHorizontal: 20,
      backgroundColor: colors.palette.green4E,
      borderRadius: 5,
      position: 'absolute',
      bottom: 200
    } as ViewStyle,

    RetryButtonText: {
      color: colors.palette.white
    } as TextStyle,

    FtdImageContainer: {
      height: Device.horizontalScale(160),
      flexDirection: 'row',
      marginHorizontal: 16,
      marginBottom: 24
    } as ViewStyle,

    FdtTextContainer: {
      justifyContent: 'center',
      marginLeft: 8,
      width: Device.horizontalScale(170)
    } as ViewStyle,

    FtdImage: {
      height: Device.horizontalScale(160),
      width: Device.horizontalScale(160)
    } as ImageStyle,

    FtdButtonContainer: {
      marginBottom: 34,
      flexDirection: 'row',
      marginHorizontal: 16
    } as ViewStyle,

    FtdCashierButtonText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      color: colors.palette.blue67
    } as TextStyle,

    FtdCashierButton: {
      height: 40,
      backgroundColor: colors.palette.transparent,
      borderWidth: 1,
      borderColor: colors.palette.blue67,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      width: Device.horizontalScale(128)
    } as ViewStyle,

    FtdPanButtonText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      color: colors.palette.white
    } as TextStyle,

    FtdPanButton: {
      height: 40,
      backgroundColor: colors.palette.green22,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      width: Device.horizontalScale(200),
      marginLeft: Device.horizontalScale(8)
    } as ViewStyle,

    VerifyPanTitleText: {
      fontFamily: fonts.medium,
      fontSize: 18,
      color: colors.palette.black00,
      lineHeight: 24
    } as TextStyle,

    VerifyPanDescText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.grey777,
      lineHeight: 15
    } as TextStyle,

    BoldText: {
      fontFamily: fonts.medium
    } as TextStyle,

    CashIconContainer: {
      marginTop: 2
    } as ViewStyle,

    CashIcon: {
      height: 20,
      width: 20
    } as ImageStyle,

    InnerContainer: {
      flexDirection: 'row',
      marginTop: 15
    },

    FaqButton: {
      flex: 1,
      height: 35,
      backgroundColor: colors.palette.transparent,
      borderWidth: 1,
      borderColor: colors.palette.blue67,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center'
    },

    PaymentStatusButton: {
      flex: 1,
      marginLeft: 12,
      height: 35,
      backgroundColor: colors.palette.transparent,
      borderWidth: 1,
      borderColor: colors.palette.blue67,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center'
    },

    DisclaimerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 20
    } as ViewStyle,

    NoteContainer: {
      flexDirection: 'row',
      paddingHorizontal: 5,
      marginBottom: 15,
      marginTop: 7,
      backgroundColor: colors.palette.greyEDE,
      borderLeftWidth: 2,
      borderLeftColor: colors.palette.goldFB,
      borderRadius: 2,
      alignItems: 'center',
      paddingVertical: 5
    } as ViewStyle,

    NoteBold: {
      fontFamily: fonts.medium,
      fontSize: 10,
      color: colors.palette.greyD4D,
      paddingHorizontal: 5
    } as TextStyle,

    Note: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.greyD4D,
      marginRight: 15
    } as TextStyle,

    PixelEventContainer: {
      display: 'none'
    },

    TicketDesc: {
      fontFamily: fonts.regular,
      fontSize: 14,
      color: colors.palette.black80,
      lineHeight: 20,
      marginBottom: 24
    } as TextStyle,

    ScrollView: {
      flexGrow: 1
    },

    // New styles

    PaymentContainer: {
      paddingHorizontal: 26,
      paddingTop: 28,
      flexGrow: 1
    } as ViewStyle,

    PaymentContainerMain: {
      flex: 1,
      paddingHorizontal: 26,
      paddingTop: 62,
      marginTop: 10
    } as ViewStyle,

    PrimaryCard: {
      backgroundColor: colors.cardViewBackgroundColor,
      paddingBottom: 24,
      borderRadius: 16
    } as ViewStyle,

    PaymentStatusContainer: {
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingHorizontal: 24
    } as ViewStyle,

    SectionBannerContainerContent: {
      paddingHorizontal: 5
    } as ViewStyle,

    PaymentStatusTextContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    PaymentStatusText: {
      marginLeft: 5,
      fontSize: 18,
      fontWeight: '500',
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    PaymentDescription: {
      fontSize: 12,
      textAlign: 'center',
      marginTop: 8,
      fontWeight: '400',
      color: colors.palette.gre7A7,
      marginBottom: 24
    } as TextStyle,

    PaymentDate: {
      fontSize: 12,
      textAlign: 'center',
      fontWeight: '400',
      color: colors.palette.grey909,
      marginTop: 4
    } as TextStyle,

    PaymentLabel: {
      fontSize: 12,
      textAlign: 'center',
      marginTop: 14,
      fontWeight: '400',
      color: colors.palette.grey909,
      marginBottom: 4
    } as TextStyle,

    Amount: {
      fontSize: 48,
      fontFamily: fonts.regular,
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    ButtonContainer: {
      marginTop: 24,
      marginHorizontal: 16
    } as ViewStyle,

    BottomContainer: {
      paddingHorizontal: 12
    } as ViewStyle,

    Button: {
      flexDirection: 'row',
      borderRadius: 10,
      height: 54,
      alignItems: 'center',
      justifyContent: 'center'
    } as ViewStyle,

    FailedButton: {
      backgroundColor: colors.palette.redD5
    } as ViewStyle,

    SuccessButton: {
      backgroundColor: colors.palette.green0F
    } as ViewStyle,

    ButtonText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.palette.white,
      marginRight: 8,
      fontFamily: fonts.medium
    } as TextStyle,

    SecondaryCard: {
      marginTop: 24
    } as ViewStyle,

    TransactionHeader: {
      marginBottom: 6,
      color: colors.inverseBlackWhiteColor,
      fontSize: 14,
      lineHeight: 16,
      fontWeight: '500',
      textAlign: 'center'
    } as TextStyle,

    TransactionDesc: {
      color: colors.palette.black80,
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 14.4,
      textAlign: 'center'
    } as TextStyle,

    TransactionCellLabel: {
      fontSize: 12,
      color: colors.palette.gre7A7,
      fontWeight: '500'
    } as TextStyle,

    TransactionCellValue: {
      fontSize: 14,
      color: colors.palette.gre7A7,
      fontWeight: '400'
    } as TextStyle,

    TransactionCard: {
      backgroundColor: colors.cardViewBackgroundColor,
      paddingHorizontal: 25,
      marginTop: 18,
      borderRadius: 16
    } as ViewStyle,

    Row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 16,
      alignItems: 'center'
    } as ViewStyle,

    BottomBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.gre7A7
    } as ViewStyle,

    PaymentSuccess: {
      height: 16,
      width: 16
    } as ImageStyle,

    PaymentPending: {
      alignItems: 'center',
      paddingTop: 20
    } as ViewStyle,

    DepositText: {
      color: colors.palette.green65,
      fontSize: 14,
      fontWeight: '400',
      marginTop: 8
    } as TextStyle,

    DepositTextBold: {
      fontSize: 14,
      fontFamily: fonts.semibold
    } as TextStyle,

    OfferText: {
      fontSize: 10,
      color: colors.palette.greyA6A,
      marginTop: 8
    } as TextStyle,

    DepositCodeContainer: {
      backgroundColor: isDark ? colors.palette.yellow2512 : colors.palette.grey95,
      paddingLeft: 16,
      paddingRight: 8,
      paddingVertical: 10,
      marginTop: 12,
      marginHorizontal: 16,
      borderRadius: 8,
      borderWidth: 0.5,
      borderColor: isDark ? colors.palette.yellow2514 : colors.palette.yellow2512
    } as ViewStyle,

    OfferCodeDetailsContainer: {
      flexDirection: 'row',
      alignItems: 'center'
    },

    DepositCodeIcon: {},

    DepositCodeLabel: {
      color: colors.palette.orange,
      fontSize: 12,
      fontFamily: fonts.medium
    } as TextStyle,

    DepositCode: {
      marginLeft: 6,
      color: colors.customButtonTextColor,
      fontSize: 12,
      fontFamily: fonts.semibold,
      textTransform: 'uppercase'
    } as TextStyle,

    TicketHeader: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: 14,
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.regular
    } as TextStyle,

    BalanceHeader: {
      textAlign: 'center',
      marginTop: 16,
      fontWeight: '500',
      fontSize: 14,
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.bold
    } as TextStyle,

    PendingPaymentContainerColor: {
      flex: 1,
      backgroundColor: colors.palette.blue67
    } as ViewStyle,

    Registered: {
      fontWeight: '500',
      fontSize: 14,
      color: colors.palette.green4E,
      fontFamily: fonts.medium
    } as TextStyle,

    TicketContainer: {
      paddingLeft: 20,
      paddingVertical: 2,
      flexDirection: 'row',
      paddingBottom: 19.5
    } as ViewStyle,

    TicketContainerMain: {
      paddingVertical: 2,
      flexDirection: 'row',
      marginBottom: 3
    } as ViewStyle,

    RightPadding: {
      paddingRight: 20
    } as ViewStyle,

    LeftTicketContainer: {
      flex: 8
    } as ViewStyle,

    ViewAllTicketContainer: {
      flex: 2,
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingVertical: 2
    } as ViewStyle,

    ViewAllText: {
      fontSize: 20,
      color: colors.palette.blue04
    } as TextStyle,

    TicketWrapper: {
      paddingVertical: 2,
      paddingLeft: 2,
      flexDirection: 'row'
    } as ViewStyle,

    TicketLarge: {
      width: Device.screenWidth - 100
    } as ViewStyle,

    TicketSmall: {
      width: Device.screenWidth - 150
    } as ViewStyle,

    DashedBorder: {
      height: 0.5,
      borderWidth: 0.5,
      flex: 1,
      borderColor: isDark ? colors.palette.yellow2514 : colors.palette.yellow2512,
      marginLeft: -16,
      marginRight: -8,
      marginVertical: 12
    } as ViewStyle,

    MarginBottom: {
      marginBottom: 5
    } as ViewStyle,

    RecommendedGameHeader: {
      fontFamily: fonts.semibold,
      fontSize: 14,
      paddingLeft: 20,
      marginTop: 24,
      marginBottom: 8,
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    CashGameListItem: {
      backgroundColor: isDark ? colors.palette.grey373 : colors.palette.white
    } as ViewStyle,

    CommonText: {
      fontFamily: fonts.medium,
      color: colors.palette.black212,
      marginTop: 20
    } as TextStyle,

    FaqContainer: {
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingVertical: 30
    } as ViewStyle,

    FaqText: {
      fontFamily: fonts.regular,
      color: colors.inverseBlackWhiteColor,
      fontSize: 14
    } as TextStyle,

    ClickHere: {
      color: colors.customButtonTextColor,
      textDecorationLine: 'underline'
    } as TextStyle,

    PendingNote: {
      backgroundColor: colors.palette.yellow0D4,
      padding: 10,
      borderRadius: 8,
      marginVertical: 20,
      alignItems: 'center',
      textAlign: 'center',
      lineHeight: 24,
      letterSpacing: 0.01
    } as TextStyle,

    NoteTextPrimary: {
      fontWeight: 'bold',
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0.01
    } as TextStyle,

    NoteTextSecondary: {
      fontWeight: 'normal',
      fontSize: 16,
      lineHeight: 24
    } as TextStyle,

    Timer: {
      color: colors.palette.black212,
      fontSize: 45,
      fontFamily: fonts.semibold,
      textAlign: 'center'
    } as TextStyle,

    ProcessingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 20,
      marginTop: 9
    } as ViewStyle,

    ProcessingText: {
      color: colors.palette.grey909,
      fontSize: 14,
      textAlign: 'center',
      marginLeft: 5
    } as TextStyle,

    Rectangle: {
      height: 65,
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 20,
      position: 'relative'
    } as ViewStyle,
    IconContainer: {
      flex: 3
    } as ViewStyle,
    RightContainer: {
      flex: 6
    } as ViewStyle,
    BottomPanel: {
      display: 'none',
      backgroundColor: colors.palette.green22,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomRightRadius: 8,
      borderBottomLeftRadius: 8
    } as ViewStyle,
    BottomText: {
      color: colors.palette.white,
      margin: 6,
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.medium
    } as TextStyle,
    leftCircle: {
      height: 20,
      width: 15,
      backgroundColor: colors.palette.white,
      borderTopRightRadius: 10,
      borderBottomRightRadius: 10,
      position: 'absolute',
      top: 22,
      left: -26
    },
    SectionBannerContainer: {
      paddingLeft: 20,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    TournamentName: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: colors.palette.grey21,
      marginBottom: 9
    } as TextStyle,

    TournamentDate: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: colors.palette.black80,
      marginRight: 8
    } as TextStyle,

    TournamentTime: {
      fontFamily: fonts.regular,
      lineHeight: 16,
      fontSize: 12,
      color: colors.palette.black2E
    },
    RightIconContainer: {
      flex: 1,
      alignItems: 'flex-end'
    },
    Date: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    Gradient: {
      borderRadius: 4,
      paddingHorizontal: 6,
      paddingVertical: 2
    },
    TickIcon: {
      height: 12,
      width: 12,
      marginEnd: 5,
      tintColor: colors.palette.white
    } as ImageStyle,

    TotalBalance: {
      fontSize: 12,
      color: isDark ? colors.palette.greyD3D : colors.palette.grey7A7,
      fontFamily: fonts.regular
    } as TextStyle,

    ConfettiLottie: {
      position: 'absolute',
      width: Device.screenWidth,
      height: 400,
      top: 0
    } as ViewStyle,

    SuccessLottie: {
      width: 150,
      height: 150,
      alignSelf: 'center',
      position: 'absolute',
      right: -10
    } as ViewStyle,

    FailedLottie: {
      width: 60,
      height: 100,
      marginVertical: 10,
      marginBottom: 30,
      alignSelf: 'center'
    } as ViewStyle,

    // breakup styles
    DepositContainerMargin: {
      marginTop: 18
    },
    DepositContainer: { backgroundColor: isDark ? colors.palette.black : colors.palette.whiteFAF, width: '100%', paddingtop: 5 },
    DepositRequestedContainer: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingHorizontal: 13, marginVertical: 10 },
    ProcessingFeeContiainer: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingHorizontal: 13, marginBottom: 10 },
    GreenGradientContainer: { width: '100%', paddingHorizontal: 13, paddingVertical: 10 },
    LimitedOfferContainer: { flexDirection: 'row', alignItems: 'center', width: '100%' },
    PaddingGapHorizontal: { paddingHorizontal: 13 },
    TotalDebitedContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      paddingHorizontal: 13,
      marginTop: 10,
      marginBottom: 12
    },
    ProcessingBreakupContainer: {
      width: '100%',
      paddingHorizontal: 13,
      paddingVertical: 8,
      backgroundColor: isDark ? colors.palette.black141 : colors.palette.black212 + '08'
    },
    ProcessingFeeInsideContainer: { width: '100%', flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
    GreyLine: { width: '100%', height: 1, backgroundColor: colors.palette.black0D },
    FlexGap: { flex: 1 },
    ProcessingMode: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.greyBDB,
      fontSize: 10,
      fontFamily: fonts.regular,
      lineHeight: 13
    },
    ProcessingFeeInsideHeading: { color: colors.palette.gre7A7, fontSize: 12, fontFamily: fonts.regular, lineHeight: 15 },
    ProcessingFeeInsideActual: {
      color: colors.palette.grey909,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18,
      textDecorationLine: 'line-through'
    },
    ProcessingFeeInside: { color: colors.palette.gre7A7, fontSize: 14, fontFamily: fonts.regular, lineHeight: 18 },
    GstContainer: { width: '100%', flexDirection: 'row', alignItems: 'center', marginTop: 10 },
    GstHeading: { color: colors.palette.grey7A, fontSize: 12, fontFamily: fonts.regular, lineHeight: 15 },
    Gst: { color: colors.palette.grey7A, fontSize: 14, fontFamily: fonts.regular, lineHeight: 18 },
    TotalDebited: { color: colors.palette.green4E, fontSize: 14, fontFamily: fonts.medium, lineHeight: 18 },
    TotalDebitedActual: {
      color: colors.palette.grey909,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 15,
      textDecorationLine: 'line-through'
    },
    TotalDebitedHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium,
      lineHeight: 17
    },

    LimitedOffer: { color: colors.palette.green4E, fontSize: 12, fontFamily: fonts.regular, lineHeight: 16 },
    LimitedOfferHeading: {
      color: isDark ? colors.palette.white : colors.palette.green4E,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 16
    },

    ProcessingFeesActual: {
      color: colors.palette.grey909,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18,
      textDecorationLine: 'line-through'
    },
    ProcessingFees: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18
    },
    ProcessingFeesHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 16
    },

    DepositRequestedHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 16
    },
    DepositRequested: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18
    },
    MissionsBonusText: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: colors.palette.green65,
      marginTop: 5
    } as ViewStyle,

    RecentlyPlayedContainer: {
      marginVertical: 24
    } as ViewStyle,

    RecentlyPlayedText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      color: colors.inverseBlackWhiteColor,
      marginHorizontal: 16
    } as TextStyle,

    DottedLine: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.greyBDB,
      marginHorizontal: 16,
      marginVertical: 8
    } as TextStyle,

    SuccessScreenContainer: {
      flex: 1,
      backgroundColor: colors.screenBackgroundColorHigh,
      paddingBottom: 24
    },

    AmountDetailsContainer: {
      paddingHorizontal: 16,
      paddingTop: 22,
      backgroundColor: isDark ? colors.palette.green163 : colors.palette.cyanF9,
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
      paddingBottom: 18
    },

    GstBonusContainer: {
      flexDirection: 'row',
      borderRadius: 8,
      alignItems: 'center',
      marginHorizontal: 16,
      paddingLeft: 16,
      paddingRight: 8,
      paddingVertical: 10,
      marginTop: 24
    },

    MaskView: {
      position: 'absolute',
      left: 0
    },

    GstBonusHeadingContainer: {
      marginLeft: 8,
      flex: 1
    },

    GstBonusSubHeading: {
      color: colors.palette.blueF7,
      fontSize: 12,
      fontFamily: fonts.medium
    },

    GstBonusHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.semibold,
      marginTop: 2
    },

    GstBonusAmount: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 6,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white
    },

    GstBonusAmountText: {
      color: colors.palette.blueF7,
      fontSize: 14,
      fontFamily: fonts.bold
    },

    LearnMoreButton: {
      marginLeft: 48,
      marginTop: 4
    },

    LearnMoreText: {
      color: isDark ? colors.palette.greyA6A : colors.palette.gre7A7,
      fontSize: 10
    },

    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center'
    },

    AmountLottieViewContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    },

    DownloadInvoiceButton: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 8,
      borderRadius: 6,
      minWidth: 76,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white
    },
    DownloadShimmer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 6,
      height: 38,
      width: 77,
      borderCurve: 'continuous'
    },

    DownloadInvoiceText: {
      marginLeft: 4,
      color: isDark ? colors.palette.white : colors.palette.blue67,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginVertical: 12
    },

    DownloadInvoiceContainer: {
      marginTop: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },

    ViewDetailContainer: { flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center' },
    ViewDetailText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      lineHeight: 20,
      fontFamily: fonts.medium,
      marginHorizontal: 3
    },
    NewGstContainer: {
      borderRadius: 4,
      marginTop: 12,
      paddingHorizontal: 8,
      paddingVertical: 4,
      marginHorizontal: -24,
      alignSelf: 'center',
      backgroundColor: isDark ? colors.palette.green101 : colors.palette.whiteF9
    },
    GstTextStyle: {
      color: isDark ? colors.palette.white : colors.palette.black80,
      fontSize: 14,
      fontFamily: fonts.medium
    },
    GstTestDescriptionStyle: {
      color: isDark ? colors.palette.white : colors.palette.grey909,
      fontSize: 14,
      fontFamily: fonts.regular
    },

    BirthdayCake: {
      width: 64,
      height: 64,
      marginRight: 12
    },

    BirthdayOfferContainer: {
      marginHorizontal: 16,
      marginVertical: 12,
      backgroundColor: colors.palette.grey4FA,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.palette.grey4FA
    },

    BirthdayOfferDetails: {
      paddingHorizontal: 12,
      paddingVertical: 16,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.palette.white,
      borderRadius: 16
    },

    BirthdayOfferTitle: {
      fontFamily: fonts.medium,
      color: colors.palette.black212
    },

    BirthdayMoneyContainer: {
      padding: 8,
      backgroundColor: colors.palette.yellowBED,
      borderWidth: 0.5,
      borderColor: colors.palette.redF27,
      borderRadius: 8,
      borderStyle: 'dashed',
      marginTop: 8

    },

    BirthdayMoneyDesc: {
      fontFamily: fonts.semibold,
      color: colors.palette.grey646
    },

    BirthdayMoney: {
      fontFamily: fonts.bold,
      color: colors.palette.redF27
    },

    ViewEarningsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingLeft: 16,
      paddingRight: 12,
      paddingVertical: 10
    },

    ViewEarningsText: {
      color: colors.palette.black212,
      fontSize: 10
    },

    ViewEarningsButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: 16
    },

    ViewEarningsButtonText: {
      fontFamily: fonts.medium,
      color: colors.palette.blue67,
      fontSize: 10,
      marginRight: 4
    },

    RightArrow: {
      transform: [{rotate: '90deg'}]
    },

    BirthdayCap: {
      width: 44,
      height: 44,
      position: 'absolute',
      top: -21,
      left: -18
    }

  })
