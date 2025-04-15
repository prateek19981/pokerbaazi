import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    // breakup styles
    DepositContainerMargin: {
      marginHorizontal: -15,
      marginTop: 10,
      marginBottom: -13,
      borderRadius: 8,
      overflow: 'hidden'
    },
    DepositContainer: { width: '100%', paddingBottom: 10 },
    DepositRequestedContainer: { width: '100%', marginVertical: 5, paddingHorizontal: 16 },
    ProcessingFeeContiainer: { width: '100%', paddingTop: 5, paddingHorizontal: 16 },
    GreenGradientContainer: { width: '100%', paddingVertical: 10, marginVertical: 5, paddingHorizontal: 16 },
    LimitedOfferContainer: { flexDirection: 'row', alignItems: 'center', width: '100%' },
    PaddingGapHorizontal: { paddingHorizontal: 15 },
    MarginTop4: { marginTop: 4 },
    MarginLeft0: { marginLeft: 0 },
    TotalDebitedContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      paddingHorizontal: 15,
      marginTop: 10,
      marginBottom: 12
    },
    ShowProcessingContainer: {
      height: 24,
      borderRadius: 4,
      paddingHorizontal: 11,
      marginBottom: 4,
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08',
      marginHorizontal: 16
    },
    CaretRight: { marginRight: 5 },
    CaretRightDiff: { marginLeft: 17 },
    CaretIcon: { color: isDark ? colors.palette.gre7A7 : colors.palette.greyA2 },
    ShowProcessingText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 16,
      marginRight: 3
    },
    ProcessingBreakupMargins: { marginBottom: 8, borderRadius: 7, overflow: 'hidden', marginHorizontal: 16 },
    ProcessingBreakupContainer: {
      width: '100%',
      paddingHorizontal: 8,
      paddingVertical: 8,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08'
    },
    ProcessingFeeInsideContainer: { width: '100%', flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
    GreyLine: { width: '100%', height: 1, backgroundColor: isDark ? colors.palette.white1A : colors.palette.black0D },
    FlexGap: { flex: 1 },
    ProcessingMode: {
      color: isDark ? colors.palette.black80 : colors.palette.grey909,
      fontSize: 10,
      fontFamily: fonts.regular,
      lineHeight: 13
    },
    ProcessingFeeInsideHeading: {
      color: isDark ? colors.palette.greyA6A : colors.palette.black80,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 15
    },
    ProcessingFeeInsideActual: {
      color: colors.palette.gre7A7,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18,
      textDecorationLine: 'line-through'
    },
    ProcessingFeeInside: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18
    },
    GstContainer: { width: '100%', flexDirection: 'row', alignItems: 'center', marginTop: 10 },
    GstHeading: {
      color: isDark ? colors.palette.greyA6A : colors.palette.black80,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 15
    },
    GstActual: {
      color: colors.palette.gre7A7,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18,
      textDecorationLine: 'line-through'
    },
    Gst: { color: isDark ? colors.palette.white : colors.palette.black212, fontSize: 14, fontFamily: fonts.regular, lineHeight: 18 },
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

    LimitedOffer: { color: colors.palette.green4E, fontSize: 14, fontFamily: fonts.medium, lineHeight: 16 },
    LimitedOfferHeading: {
      color: colors.palette.green4E, // isDark ? colors.palette.white : colors.palette.green4E,
      fontSize: 12,
      fontFamily: fonts.medium,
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
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18
    },
    ProcessingFeesHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 16,
      marginRight: 5
    },

    ProcessingFeeNote: {
      color: colors.palette.grey909,
      fontSize: 10
    },

    FreeText: { color: colors.palette.green4E, fontSize: 14, fontFamily: fonts.medium, lineHeight: 16 },

    DepositRequestedHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium,
      lineHeight: 16
    },
    DepositRequestedActual: {
      color: colors.palette.grey909,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 15,
      textDecorationLine: 'line-through'
    },
    DepositRequested: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium,
      lineHeight: 18
    },

    GstApplicableHeading: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular
    },
    GstApplicableActual: {
      color: colors.palette.grey909,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 18,
      textDecorationLine: 'line-through'
    },
    GstApplicable: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18
    },
    AmountYouWillGet: {
      color: isDark ? colors.palette.white : colors.palette.black18,
      fontSize: 14,
      fontFamily: fonts.medium,
      lineHeight: 18
    },
    SubText: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.greyBDB,
      fontFamily: fonts.regular,
      fontSize: 10
    },
    DownloadInvoiceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 7,
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8
    },
    DownloadInvoiceButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },
    DownloadInvoiceText: {
      marginHorizontal: 4,
      color: isDark ? colors.palette.white : colors.palette.blue67,
      fontSize: 12,
      fontFamily: fonts.medium
    },

    SpaceBetweenRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      marginBottom: 10
    } as ViewStyle,

    Row: {
      flexDirection: 'row',
      alignItems: 'center'
    },

    AmountAddedText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12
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

    TaxComputationIndex: {
      backgroundColor: isDark ? colors.palette.blueCC : colors.palette.cyan186,
      borderRadius: 6,
      width: 16,
      height: 16,
      marginHorizontal: 4,
      justifyContent: 'center',
      alignItems: 'center'
    },

    TaxComputationIndexText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 10
    },

    Gst100PercentContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row'
    },

    Gst100PercentText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 10,
      fontFamily: fonts.medium,
      marginLeft: 4,
      paddingVertical: 7
    },
    InfoIconContainer: {
      height: 16,
      width: 16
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
      fontSize: 10,
      lineHeight: 15,
      fontFamily: fonts.bold
    }
  })
