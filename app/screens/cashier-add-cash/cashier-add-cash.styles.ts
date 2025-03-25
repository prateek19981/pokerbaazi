import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { BIG_BUTTON_BORDER_RADIUS, BIG_BUTTON_HEIGHT, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    CancelKYCButton: {
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
      borderWidth: isDark ? 0 : 2,
      borderColor: colors.palette.blue67
    } as ViewStyle,

    CancelKYCText: {
      color: isDark ? colors.palette.whiteEA : colors.palette.blue67
    } as TextStyle,
    ScrollableContainer: {
      justifyContent: 'flex-start',
      marginHorizontal: 15,
      paddingBottom: 113
    },
    Flex: {
      flex: 1
    },
    ContentContainer: {
      paddingHorizontal: 16
    } as ViewStyle,
    PaddingBottom: {
      height: 150
    } as ViewStyle,

    Form: {
      borderRadius: 6,
      marginHorizontal: 16,
      marginTop: 25,
      paddingTop: 16
    } as ViewStyle,

    ButtonText: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: colors.palette.white,
      textAlign: 'center',
      lineHeight: 20
    } as TextStyle,

    Button: {
      marginHorizontal: 10,
      marginTop: 18,
      marginBottom: 22,
      backgroundColor: colors.palette.blue67,
      borderRadius: 5,
      height: 50,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    FeaturedOffersContainer: {
      paddingBottom: 20
    } as ViewStyle,

    CouponSectionText: {
      color: colors.palette.black933,
      fontSize: 18,
      fontFamily: fonts.regular,
      marginLeft: 16,
      marginTop: 20
    } as TextStyle,

    AbsoluteCenter: {
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2,
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    } as ViewStyle,

    Absolute: {
      position: 'absolute'
    },
    Container: {
      flex: 1,
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white
    } as ViewStyle,

    EmptyTransparentView: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 50
    },

    KeyboardView: {
      flex: 1
    } as ViewStyle,

    CashBalanceTitle: {
      flex: 0.5,
      alignItems: 'flex-start'
    } as ViewStyle,

    CashBalanceValue: {
      flex: 0.5,
      alignItems: 'flex-end'
    } as ViewStyle,

    CashBalanceHeader: {
      flexDirection: 'row',
      marginTop: 25,
      marginBottom: 8
    } as ViewStyle,

    StaticText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium
    } as TextStyle,

    RupeeText: {
      fontFamily: fonts.regular
    } as TextStyle,

    BalanceText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.semibold
    } as TextStyle,

    MainCardView: {
      paddingHorizontal: 10,
      paddingVertical: 20,
      justifyContent: 'center',
      backgroundColor: colors.cardViewBackgroundColor,
      marginHorizontal: 15,
      marginBottom: 20,
      borderRadius: 16
    } as ViewStyle,

    LimitsCardView: {
      paddingHorizontal: 10,
      paddingVertical: 20,
      justifyContent: 'center',
      backgroundColor: colors.cardViewBackgroundColor,
      marginHorizontal: 15,
      marginBottom: 16,
      marginTop: 16,
      borderRadius: 16
    } as ViewStyle,

    GstVideoContainer: {
      borderRadius: 8,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.white20 : colors.palette.black10,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingVertical: 12,
      marginTop: 20,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white
    } as ViewStyle,

    GstInfoHeadingContainer: {
      marginLeft: 10,
      flex: 1
    },

    GstInfoHeading: {
      color: isDark ? colors.palette.white : colors.palette.blue67,
      fontSize: 14
    },

    GstInfoSubHeading: {
      color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
      fontSize: 10
    },

    RightIcon: {
      transform: [{ rotate: '90deg' }]
    },

    InternalCardView: {
      marginTop: 16,
      paddingVertical: 14
    } as ViewStyle,

    SpaceBetweenRow: {
      flexDirection: 'row',
      justifyContent: 'space-between'
    } as ViewStyle,

    ButtonIconPosition: {
      marginLeft: 6
    },

    ButtonTextContainer: {
      marginLeft: 8,
      flex: 1
    },

    ArrowContainer: {
      width: 15,
      height: 20,
      justifyContent: 'center'
    } as ViewStyle,

    Arrow: {
      borderColor: colors.palette.grey646,
      borderTopWidth: 0,
      borderRightWidth: 2,
      borderBottomWidth: 2,
      marginRight: 22,
      padding: 5,
      borderLeftWidth: 0,
      transform: [{ rotate: '-45deg' }]
    } as ViewStyle,

    SmallCardView: {
      marginTop: 40,
      paddingHorizontal: 16,
      paddingVertical: 15,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
      borderWidth: 1,
      borderColor: colors.palette.black10
    } as ViewStyle,

    CouponAndOffersText: {
      color: isDark ? colors.palette.white : colors.palette.grey373,
      fontFamily: fonts.medium
    },

    OtherGreyStaticText: {
      color: isDark ? colors.palette.greyCC : colors.palette.grey61,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 14
    } as TextStyle,

    OtherGreySubText: {
      color: colors.palette.greyB3,
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 12
    } as TextStyle,

    completeKYCButton: {
      height: 21,
      paddingHorizontal: 10,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 2,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
      marginRight: 25
    },

    completeKYCText: {
      color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
      fontSize: 12,
      fontFamily: fonts.regular
    },

    FirstDetailView: {
      marginRight: 11,
      marginLeft: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      height: 17
    } as ViewStyle,

    SecondDetailView: {
      marginTop: 17,
      marginRight: 11,
      marginLeft: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      height: 17
    } as ViewStyle,

    ThirdDetailView: {
      marginTop: 16,
      marginRight: 11,
      marginLeft: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: 17
    } as ViewStyle,

    AmountText: {
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 17
    } as TextStyle,

    GreenText: {
      color: colors.palette.green22,
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 17
    } as TextStyle,

    CouponContainer: {
      marginTop: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      height: 50
    } as ViewStyle,

    SeparatorView: {
      backgroundColor: colors.palette.greyDB,
      height: 1,
      borderRadius: 2,
      marginTop: 4
    } as ViewStyle,

    AddDefaultMoneyContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 12,
      flexWrap: 'wrap',
      marginHorizontal: 15
    } as ViewStyle,

    AddDefaultMoneyView: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 32,
      width: Device.horizontalScale(96),
      borderRadius: 8,
      borderColor: isDark ? colors.palette.whiteO1 : colors.palette.black10,
      borderWidth: 1,
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white
    } as ViewStyle,

    AddDefaultMoneyText: {
      color: colors.palette.gre7A7,
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 20
    } as TextStyle,

    AddCashText: {
      color: colors.palette.white,
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 19
    } as TextStyle,

    AddCashButton: {
      height: BIG_BUTTON_HEIGHT,
      backgroundColor: colors.palette.green04,
      borderRadius: BIG_BUTTON_BORDER_RADIUS,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 10
    } as ViewStyle,

    DescriptiveText: {
      color: isDark ? colors.palette.black80 : colors.palette.greyA6A,
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 12,
      textAlign: 'center',
      marginTop: 8
    } as TextStyle,

    DescriptionCardContainer: {
      marginLeft: 10
    } as ViewStyle,

    DescriptiveRedText: {
      color: isDark ? colors.palette.greyA6A : colors.palette.black212,
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 12,
      textAlign: 'center',
      textDecorationLine: 'underline'
    } as TextStyle,

    CurrencyText: {
      color: colors.palette.blue04,
      fontFamily: fonts.regular,
      fontSize: 22,
      lineHeight: 27,
      paddingRight: 2
    } as TextStyle,

    AddCurrencyTextInput: {
      color: colors.palette.blue04,
      fontFamily: fonts.regular,
      fontSize: 22,
      height: 25,
      paddingHorizontal: 0,
      paddingVertical: 0,
      flex: 1
    } as TextStyle,

    CrossButtonView: {
      position: 'absolute',
      right: 4,
      paddingLeft: 40,
      paddingVertical: 6
    } as ViewStyle,

    CouponView: {
      flexDirection: 'row',
      height: 35,
      minWidth: 60,
      maxWidth: 200,
      borderColor: colors.inverseBlackWhiteColor,
      borderRadius: 6,
      borderWidth: 1,
      marginRight: -5,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-end',
      marginBottom: 10
    } as ViewStyle,

    BetterInputContainer: {
      flex: 1,
      marginHorizontal: 0,
      marginBottom: 0
    } as ViewStyle,

    CouponCodeApplyText: {
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 16
    } as TextStyle,

    CouponCodeText: {
      color: colors.inverseBlackWhiteColor,
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 14,
      paddingRight: 22,
      paddingLeft: 4
    } as TextStyle,

    CardContainer: {
      height: 66,
      marginTop: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },

    CardIconOffsetContainer: {
      marginLeft: 6
    } as ViewStyle,

    CardIconOffset: {
      height: 24,
      width: 24
    },

    Input: {
      flexDirection: 'row',
      marginLeft: 13,
      flex: 1,
      alignItems: 'center'
    } as ViewStyle,

    TitleStyle: {
      fontSize: 22,
      fontFamily: fonts.regular,
      position: 'absolute',
      alignSelf: 'center',
      left: 0
    } as TextStyle,

    TextInput: {
      fontFamily: fonts.regular,
      paddingVertical: 0,
      fontSize: 22,
      paddingHorizontal: 0,
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    MobilePrefixContainer: {
      flexDirection: 'row'
    } as ViewStyle,

    MobilePrefix: {
      flex: 0.08,
      justifyContent: 'center'
    } as ViewStyle,

    MobilePrefixStaticText: {
      lineHeight: 30,
      color: colors.inverseBlackWhiteColor,
      fontSize: 22
    } as TextStyle,

    AnimatedView: {
      flex: 1,
      alignSelf: 'flex-end',
      justifyContent: 'flex-end'
    } as ViewStyle,

    Row: {
      flexDirection: 'row',
      alignItems: 'center'
    },

    SectionHeader: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'baseline',
      justifyContent: 'space-around',
      marginTop: 30
    } as ViewStyle,

    SectionHeaderTextContainer: {
      flex: 1,
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'flex-start'
    } as ViewStyle,

    SectionMainTitle: {
      color: colors.inverseBlackWhiteColor,
      fontSize: 18,
      fontFamily: fonts.medium
    } as TextStyle,

    SectionHeaderRedirectionContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginRight: 6,
      marginTop: 4
    } as ViewStyle,

    SectionRedirectionText: {
      fontSize: 14,
      marginRight: 8,
      color: colors.inverseBlackWhiteColor
    } as TextStyle,

    FeaturedCarouselContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    } as ViewStyle,

    OverflowVisible: {
      overflow: 'visible'
    },

    FullWidthOffer: {
      width: Device.screenWidth - 50
    },

    NonFullWidthOffer: {
      width: Device.screenWidth - 50
    },

    PaginationStyle: {
      marginBottom: 6
    } as ViewStyle,

    WithdrawalInputBoxContainer: {
      borderWidth: 1,
      borderColor: isDark ? colors.palette.transparent : colors.palette.blue733,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue733,
      borderRadius: 16,
      paddingVertical: 19
    } as ViewStyle,

    WithdrawInputContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      paddingHorizontal: 5
    } as ViewStyle,

    WithdrawInput: {
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.white15 : colors.palette.blue733,
      padding: 14,
      borderRadius: 8,
      marginVertical: 0,
      marginTop: 0
    } as ViewStyle,

    InputErrorBorder: {
      borderColor: colors.palette.orange249
    },

    InputStyle: {
      fontSize: 20,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212
    } as TextStyle,

    InputRupeeIconStyle: {
      fontSize: 18,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212
    },

    PlaceHolderRupeeIconStyle: {
      fontSize: 18,
      color: colors.palette.grey909
    },

    placeHolderStyle: {
      fontSize: 20,
      color: colors.palette.grey909
    } as TextStyle,

    CouponAppliedContainer: {
      paddingHorizontal: 10,
      backgroundColor: isDark ? colors.palette.green113 : colors.palette.greenF2,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: isDark ? colors.palette.green34 : colors.palette.green22,
      borderRadius: 4,
      flexDirection: 'row',
      alignItems: 'center'
    },

    CouponAppliedCrossError: {
      backgroundColor: colors.palette.redD5
    },

    CouponAppliedErrorContainer: {
      borderColor: colors.palette.redD5,
      backgroundColor: colors.palette.orange169
    },

    CouponApplied: {
      color: colors.palette.green4E,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginVertical: 10
    } as TextStyle,

    CouponAppliedError: {
      color: isDark ? colors.palette.white : colors.palette.black212
    } as TextStyle,

    AppliedCodeErrorText: {
      color: colors.palette.redD5,
      fontSize: 12,
      marginHorizontal: 16,
      marginTop: 8
    },

    CouponRemoveIconContainer: {
      width: 14,
      height: 14,
      borderRadius: 14,
      backgroundColor: colors.inverseWhiteBlackColor,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 10
    },

    ProceedButton: {
      padding: 12,
      marginHorizontal: 16,
      borderRadius: 8,
      backgroundColor: colors.palette.blueF7,
      marginTop: 16
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 16
    } as TextStyle,

    DisabledProceedButton: {
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A
    } as ViewStyle,

    DisabledProceedButtonText: {
      color: colors.palette.white,
      fontFamily: fonts.medium,
      fontSize: 16
    } as TextStyle,

    Divider: {
      padding: 0.4,
      backgroundColor: isDark ? colors.palette.white15 : colors.palette.white
    } as ViewStyle,

    PaymentMethodsContainer: {
      alignItems: 'center',
      alignSelf: 'center',
      marginTop: 40
    },

    PaySecurelyText: {
      color: isDark ? colors.palette.black80 : colors.palette.greyA7,
      fontSize: 10,
      fontFamily: fonts.medium,
      marginBottom: 8
    },

    FooterImage: {
      width: 222,
      height: 47,
      alignSelf: 'center',
      marginVertical: 40
    } as ImageStyle,

    AmountDetailsContainer: {
      borderRadius: 8,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.white15 : colors.palette.greyE5,
      marginHorizontal: 16,
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      paddingHorizontal: 16,
      paddingTop: 10,
      marginTop: 14
    },

    TriangleContainer: {
      position: 'absolute',
      left: 35,
      top: -7,
      width: 14,
      height: 7
    },

    Triangle: {
      width: 14,
      height: 7,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 7,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.gray3F : colors.palette.greyE5
    },

    TriangleError: {
      borderBottomColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC
    },

    TriangleInside: {
      width: 14,
      height: 7,
      zIndex: 1,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 7,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.grey81C : colors.palette.white,
      marginTop: -5
    },

    TriangleInsideError: {
      borderBottomColor: isDark ? colors.palette.red2b : colors.palette.orangeF7
    },

    AmountAddedText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      marginRight: 4
    },

    ChevronIconContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyED,
      height: 16,
      width: 16,
      borderRadius: 4
    },

    ChevronDownIcon: {
      transform: [{ rotate: '-90deg' }]
    },

    ChevronUpIcon: {
      transform: [{ rotate: '90deg' }]
    },

    Amount: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium
    },

    ErrorContainer: {
      paddingBottom: 10,
      flexDirection: 'row',
      justifyContent: 'space-between'
    },

    ErrorHeading: {
      color: isDark ? colors.palette.redFFF : colors.palette.black212,
      fontSize: 12
    },

    BoldText: {
      fontFamily: fonts.semibold
    },

    ErrorSubHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium
    },

    ErrorActionText: {
      color: colors.palette.blueF7,
      fontSize: 12,
      fontFamily: fonts.medium,
      marginRight: 2,
      textAlign: 'center',
      marginLeft: 4
    },

    ErrorBorderColor: {
      borderColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC
    },

    ErrorBackground: {
      borderColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC,
      backgroundColor: isDark ? colors.palette.red2b : colors.palette.orangeF7
    },

    ShieldInfoModalContainer: {
      justifyContent: 'flex-end'
    },

    ShieldInfoDetailsContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      borderColor: isDark ? colors.palette.grey373 : colors.palette.whiteO1,
      borderWidth: 1,
      paddingHorizontal: 16,
      paddingBottom: 24
    },

    OkayButton: {
      backgroundColor: colors.palette.blue04,
      padding: 10,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 4,
      marginTop: 14
    },

    OkayButtonText: {
      color: colors.palette.white,
      fontSize: 16
    },

    Dragger: {
      backgroundColor: isDark ? colors.palette.white : colors.palette.black00,
      height: 4,
      width: 57,
      alignSelf: 'center',
      marginTop: 3,
      marginBottom: 30,
      borderRadius: 16
    },

    ShieldIconContainer: {
      width: 40,
      height: 40,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.whiteF9,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16
    },

    ShieldInfoHeading: {
      color: isDark ? colors.palette.white : colors.palette.grey373,
      fontFamily: fonts.medium,
      fontSize: 16
    },

    ShieldInfoSubHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium
    },

    ShieldInfoDetail: {
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black2120,
      marginTop: 14,
      paddingHorizontal: 16,
      paddingVertical: 21
    },

    ShieldInfoDetailText: {
      color: colors.palette.grey909,
      fontSize: 12,
      marginLeft: 6
    },

    BulletPoint: {
      fontSize: 4,
      marginTop: 4,
      color: colors.palette.grey909
    },

    FlexDirectionRow: {
      flexDirection: 'row'
    },

    CompleteKycContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? colors.palette.green195 : colors.palette.greenEA,
      paddingVertical: 2,
      paddingHorizontal: 16
    },

    CompleteKycInfo: {
      flex: 1,
      marginHorizontal: 12
    },

    NudgeHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium
    },

    NudgeSubHeading: {
      color: isDark ? colors.palette.greyA6A : colors.palette.gre7A7,
      fontSize: 10
    },

    DepositLimitContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? colors.palette.red118 : colors.palette.yellowE6,
      paddingVertical: 10,
      paddingHorizontal: 16
    },

    RupeeEllipseIcon: {
      position: 'absolute',
      left: 22
    },

    UpiDisclaimer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? colors.palette.black212 : colors.palette.greyF2,
      paddingVertical: 9,
      paddingHorizontal: 16
    },

    UpiDisclaimerText: {
      color: isDark ? colors.palette.white : colors.palette.black00,
      fontSize: 12
    },

    DepositBreakupContainer: {
      marginHorizontal: -16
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
      flex: 1
    },

    TdsCardIconOffset: {
      height: 48,
      width: 48
    },

    TdsOtherGreyStaticText: {
      color: colors.customButtonTextColor,
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.regular,
      marginBottom: 2
    } as TextStyle,

    TdsOtherGreySubText: {
      color: colors.palette.grey646,
      fontSize: 10,
      lineHeight: 12,
      fontFamily: fonts.regular
    } as TextStyle
  })
