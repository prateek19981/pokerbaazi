import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    BannedState: {
      flexGrow: 1,
      alignItems: 'flex-start',
      paddingHorizontal: 16,
      backgroundColor: colors.palette.white,
    } as ViewStyle,

    BannedStateTitle: {
      marginTop: 36,
      marginBottom: 8,
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium,
    } as TextStyle,

    BannedStateSubtitle: {
      color: colors.palette.grey646,
      fontSize: 12,
      lineHeight: 16,
      marginBottom: 20,
    } as TextStyle,

    PickerTextStyle: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      alignItems: 'center',
      height: 48,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.black42,
      paddingHorizontal: 16,
    } as ViewStyle,

    PlaceholderPickerStyle: {
      borderColor: colors.palette.black10,
    } as ViewStyle,

    InputAndroidPicker: {
      fontFamily: fonts.regular,
      fontSize: 16,
      color: colors.palette.darkGrey,
      marginBottom: 0,
      borderBottomWidth: 0,
      borderBottomColor: colors.palette.greyDB,
      flex: 1,
    } as TextStyle,

    InputBannedPicker: {
      fontSize: 14,
    } as TextStyle,

    PlaceholderStyle: {
      color: colors.palette.grey57,
    } as TextStyle,

    ArrowIcon: {
      height: 24,
      width: 24,
      marginLeft: 4,
      // transform: [{ rotate: '90deg' }],
      tintColor: colors.palette.greyA2,
    } as ImageStyle,

    UploadStyle: {
      borderRadius: 8,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: colors.palette.greyBDB,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      height: 48,
      alignSelf: 'stretch',
      marginTop: 32,
      marginBottom: 10,
    } as ViewStyle,

    PickedFileStyle: {
      justifyContent: 'space-between',
      padding: 12,
    } as ViewStyle,

    UploadFileText: {
      fontSize: 14,
      lineHeight: 24,
      color: colors.palette.gre7A7,
      flex: 1,
      paddingRight: 5,
    } as TextStyle,

    UploadAgainText: {
      fontSize: 14,
      lineHeight: 24,
      color: colors.palette.lightblue,
      fontFamily: fonts.medium,
    } as TextStyle,

    UploadIcon: {
      height: 20,
      width: 20,
      marginRight: 2,
    } as ImageStyle,

    UploadText: {
      fontSize: 14,
      lineHeight: 24,
      color: colors.palette.gre7A7,
    } as TextStyle,

    SupportedStyle: {
      borderRadius: 4,
      paddingHorizontal: 8,
      paddingVertical: 4,
      marginVertical: 2,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.palette.black2120,
      alignSelf: 'stretch',
    } as ViewStyle,

    SupportedInfoIcon: {
      height: 16,
      width: 16,
      marginRight: 8,
    } as ImageStyle,

    SupportedText: {
      fontSize: 10,
      lineHeight: 16,
      color: colors.palette.grey909,
    } as TextStyle,

    ErrorText: {
      marginTop: -4,
      marginBottom: 8,
      paddingHorizontal: 8,
      fontSize: 10,
      color: colors.palette.redFF,
    } as TextStyle,

    SampleStyle: {
      borderRadius: 8,
      paddingHorizontal: 19,
      paddingVertical: 8,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.palette.black2120,
      alignSelf: 'center',
      marginTop: 32,
    } as ViewStyle,

    SampleIcon: {
      height: 14,
      width: 14,
      marginRight: 10,
    } as ImageStyle,

    SampleText: {
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.medium,
      color: colors.palette.black212,
    } as TextStyle,

    Flex1: {
      flex: 1,
    } as ViewStyle,

    ConsentContainer: {
      flex: 1,
      paddingTop: 27,
      paddingBottom: 27,
      width: '100%',
    } as ViewStyle,

    ConsentBox: {
      borderWidth: 1,
      borderColor: colors.palette.black10,
      borderRadius: 8,
      backgroundColor: colors.palette.white,
      shadowColor: colors.palette.black10,
      shadowOffset: {
        width: 4,
        height: 4,
      },
      shadowOpacity: 1,
      shadowRadius: 20,
      elevation: 4.5,
    } as ViewStyle,

    ConsentScroll: {
      flexGrow: 1,
      width: '100%',
      paddingVertical: 30,
      paddingHorizontal: 18,
    } as ViewStyle,

    ScrollLinearGradient: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      height: 200,
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
    } as ViewStyle,

    ConsentText: {
      fontSize: 12,
      color: colors.palette.black80,
    } as TextStyle,

    CheckedRow: {
      flexDirection: 'row',
      paddingHorizontal: 16,
      paddingTop: 4,
      paddingBottom: 9,
      backgroundColor: colors.palette.transparent,
    } as ViewStyle,

    CheckedRowDisabled: {
      opacity: 0.4,
    } as ViewStyle,

    CheckboxIcon: {
      height: 16,
      width: 16,
      marginRight: 4,
    } as ImageStyle,

    CheckedIcon: {
      tintColor: colors.palette.green22,
    } as ImageStyle,

    CheckboxText: {
      color: colors.palette.black212,
      fontSize: 11,
      lineHeight: 16,
      fontFamily: fonts.medium,
    } as TextStyle,

    BottomAction: {
      justifyContent: 'flex-end',
      paddingVertical: 24,
      width: '100%',
    } as ViewStyle,

    ProceedButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 48,
    } as ViewStyle,

    pickerStyles: {
      width: Device.screenWidth * 0.8,
      maxHeight: Device.screenHeight * 0.6,
    } as ViewStyle,

    ProceedButtonText: {
      color: colors.palette.white,
      fontSize: 14,
      textTransform: 'capitalize',
    } as TextStyle,

    ButtonDisabledContainer: {
      backgroundColor: colors.palette.grey909,
    } as ViewStyle,
  })
