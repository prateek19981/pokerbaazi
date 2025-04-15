import { StyleSheet } from 'react-native'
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
    DepositContainer: {
      backgroundColor: isDark ? colors.palette.black : colors.palette.whiteFAF,
      width: '100%',
      paddingTop: 5,
      borderRadius: 8
    },
    DepositContainerStatus: {
      backgroundColor: isDark ? colors.palette.black : colors.palette.white,
      width: '100%',
      paddingTop: 17,
      paddingBottom: 8,
      borderRadius: 8
    },
    DepositRequestedContainer: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingHorizontal: 15, marginVertical: 5 },
    GstApplicableContainer: { width: '100%', paddingHorizontal: 15, marginVertical: 5 },
    ProcessingFeeContiainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '100%',
      paddingHorizontal: 15,
      marginBottom: 10,
      marginTop: 5,
      paddingTop: 5
    },
    TotalAmountPaid: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingHorizontal: 15, marginBottom: 10, paddingTop: 5 },
    GreenGradientContainer: { width: '100%', paddingHorizontal: 15, paddingVertical: 10, marginVertical: 5 },
    LimitedOfferContainer: { flexDirection: 'row', alignItems: 'center', width: '100%' },
    PaddingGapHorizontal: { paddingHorizontal: 15 },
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
      marginBottom: 9,
      marginLeft: 13,
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: isDark ? colors.palette.black00 : colors.palette.black212 + '08'
    },
    CaretIcon: { color: isDark ? colors.palette.gre7A7 : colors.palette.greyA2 },
    ShowProcessingText: {
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.regular,
      lineHeight: 16,
      marginRight: 3
    },
    ProcessingBreakupMargins: { marginHorizontal: 13, marginBottom: 8, borderRadius: 7, overflow: 'hidden' },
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
      color: isDark ? colors.palette.gre7A7 : colors.palette.greyBDB,
      fontSize: 10,
      fontFamily: fonts.regular,
      lineHeight: 13
    },
    ProcessingFeeInsideHeading: { color: colors.palette.gre7A7, fontSize: 12, fontFamily: fonts.regular, lineHeight: 15 },
    ProcessingFeeInsideActual: {
      color: isDark ? colors.palette.gre7A7 : colors.palette.grey909,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18,
      textDecorationLine: 'line-through'
    },
    ProcessingFeeInside: {
      color: isDark ? colors.palette.grey909 : colors.palette.gre7A7,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18
    },
    GstContainer: { width: '100%', flexDirection: 'row', alignItems: 'center', marginTop: 10 },
    GstHeading: { color: colors.palette.grey7A, fontSize: 12, fontFamily: fonts.regular, lineHeight: 15 },
    GstActual: {
      color: colors.palette.gre7A7,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 18,
      textDecorationLine: 'line-through'
    },
    Gst: { color: colors.palette.grey909, fontSize: 14, fontFamily: fonts.regular, lineHeight: 18 },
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
      lineHeight: 15,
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
    CaretRight: { marginRight: 5 },
    CaretRightDiff: { marginLeft: 17 },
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
    },
    CalculationContainer: {
      gap: 4
    }
  })
