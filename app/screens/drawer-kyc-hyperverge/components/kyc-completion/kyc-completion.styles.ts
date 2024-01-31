import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    KycCompletion: {
      flexGrow: 1,
      alignItems: 'center',
      paddingHorizontal: 16,
      backgroundColor: colors.palette.white,
      paddingBottom: 24,
    } as ViewStyle,

    HeaderTickStyle: {
      height: 58,
      width: 58,
      marginTop: 0,
      marginBottom: 40,
    } as ImageStyle,

    HeaderTickInfoStyle: {
      height: 58,
      width: 58,
      marginTop: 0,
      marginBottom: 20,
    } as ImageStyle,

    KycCompletionTitle: {
      marginBottom: 12,
      color: colors.palette.black212,
      fontSize: 20,
      lineHeight: 24,
      fontFamily: fonts.semibold,
    } as TextStyle,

    KycCompletionSubtitle: {
      color: colors.palette.black212,
      fontSize: 16,
      textAlign: 'center',
    } as TextStyle,

    KycCompletionInfoSubtitle: {
      marginTop: 10,
    } as TextStyle,

    SupportView: {
      position: 'absolute',
      top: Device.statusBarHeight + 15,
      right: 16,
      backgroundColor: colors.palette.greyF2,
      flexDirection: 'row',
      borderRadius: 4,
      paddingHorizontal: 10,
      paddingVertical: 5,
    } as ViewStyle,

    SupportIconStyle: {
      height: 15,
      width: 15,
      marginRight: 4,
    } as ImageStyle,

    SupportText: {
      fontSize: 12,
      color: colors.palette.blue04,
    } as TextStyle,

    ConfettiLottie: {
      position: 'absolute',
      top: -10,
      height: Device.screenHeight * 0.32,
      zIndex: 1,
    } as ViewStyle,

    DocContainer: {
      borderRadius: 8,
      backgroundColor: colors.palette.grey4FA,
      width: '100%',
      marginTop: 32,
      marginBottom: 45,
    } as ViewStyle,

    DocRow: {
      paddingHorizontal: 16,
      paddingVertical: 17,
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    DocRowBorderBottom: {
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.white,
    } as ViewStyle,

    TickStyle: {
      height: 20,
      width: 20,
      marginRight: 10,
    } as ImageStyle,

    DocTitle: {
      color: colors.palette.black212,
      fontSize: 14,
      lineHeight: 24,
      fontFamily: fonts.medium,
      flex: 1,
    } as TextStyle,

    ArrowContainer: {
      marginLeft: 4,
    } as ViewStyle,

    ArrowIcon: {
      height: 20,
      width: 20,
    } as ImageStyle,

    ArrowUpIcon: {
      transform: [{ rotate: '180deg' }],
    } as ImageStyle,

    DocCardStyle: {
      borderRadius: 8,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.greyE9E,
      marginHorizontal: 16,
      marginTop: 2,
      marginBottom: 16,
    } as ViewStyle,

    DocCardHeaderStyle: {
      paddingVertical: 4,
      paddingHorizontal: 4,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderColor: colors.palette.greyE9E,
    } as ViewStyle,

    DocPassportCardHeaderStyle: {
      paddingVertical: 6,
    } as ViewStyle,

    DocDLCardHeaderStyle: {
      paddingVertical: 8,
      backgroundColor: colors.palette.redFFF,
      justifyContent: 'center',
      borderTopRightRadius: 8,
      borderTopLeftRadius: 8,
    } as ViewStyle,

    DlHeaderTitle: {
      color: colors.palette.black00,
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.semibold,
    } as TextStyle,

    DocPanCardHeaderStyle: {
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    } as ViewStyle,

    DocCardBodyStyle: {
      paddingHorizontal: 16,
      paddingTop: 11,
      paddingBottom: 17,
    } as ViewStyle,

    MarginTop: {
      marginTop: 12,
    } as ViewStyle,

    BannedRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
      marginHorizontal: 16,
      marginVertical: 16,
      backgroundColor: colors.palette.white,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
    } as ViewStyle,

    BannedDocText: {
      fontSize: 14,
      lineHeight: 20,
      color: colors.palette.black,
      flex: 1,
    } as TextStyle,

    DocNameLargeText: {
      fontSize: 12,
    } as TextStyle,

    BannedUploadBox: {
      paddingTop: 5,
      paddingBottom: 5,
      paddingLeft: 5,
      paddingRight: 2,
    } as ViewStyle,

    BannedUploadIcon: {
      height: 14,
      width: 14,
      tintColor: colors.palette.grey373,
    } as ImageStyle,

    Row: {
      flexDirection: 'row',
    } as ViewStyle,

    RowCell: {
      paddingRight: 4,
      flex: 1,
      maxWidth: '70%',
    } as ViewStyle,

    NameText: {
      color: colors.palette.black212,
      fontSize: 14,
      lineHeight: 20,
      fontFamily: fonts.medium,
    } as TextStyle,

    ValueText: {
      color: colors.palette.black212,
      fontSize: 14,
      lineHeight: 20,
    } as TextStyle,

    AadhaarStyle: {
      height: (Device.screenWidth * 0.65 * 28) / 224,
      width: Device.screenWidth * 0.65,
    } as ImageStyle,

    PassportStyle: {
      width: Device.screenWidth * 0.26,
      height: (Device.screenWidth * 0.26 * 24) / 93,
    } as ImageStyle,

    VoterIdStyle: {
      height: (Device.screenWidth * 0.6 * 28) / 214,
      width: Device.screenWidth * 0.6,
    } as ImageStyle,

    PanStyle: {
      height: ((Device.screenWidth - 66) * 55) / 294,
      width: Device.screenWidth - 66,
      borderRadius: 8,
      marginTop: 1,
    } as ImageStyle,

    BankIconStyle: {
      height: 60,
      width: 66,
      marginBottom: 26,
    } as ImageStyle,

    BankIconText: {
      color: colors.palette.black212,
      fontSize: 14,
      textAlign: 'center',
      marginHorizontal: Device.screenWidth * 0.08,
    } as TextStyle,

    BottomAction: {
      paddingVertical: 26,
      width: '100%',
    } as ViewStyle,

    ProceedButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      textTransform: 'capitalize',
    } as TextStyle,

    SkipButton: {
      alignItems: 'center',
      marginTop: 12,
    } as ViewStyle,

    SkipButtonText: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium,
    } as TextStyle,
  })
