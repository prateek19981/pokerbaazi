import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: colors.palette.white
    } as ViewStyle,

    CardView: {
      marginTop: 16,
      paddingBottom: 20,
      marginHorizontal: 16
    } as ViewStyle,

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

    Button: {
      backgroundColor: colors.palette.blue04,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 24,
      marginBottom: 12
    } as ViewStyle,

    ButtonDisabled: {
      backgroundColor: colors.palette.greyE9E,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 24,
      marginBottom: 12
    } as ViewStyle,

    ButtonText: {
      fontFamily: fonts.medium,
      fontSize: 16,
      lineHeight: 19,
      paddingVertical: 12,
      color: colors.palette.white
    } as TextStyle,

    FooterText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 16,
      color: colors.palette.grey8B,
      textAlign: 'center',
      alignSelf: 'center',
      width: Device.screenWidth * 0.8
    } as TextStyle,

    TermsText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 15,
      color: colors.palette.blue04,
      textAlign: 'center'
    } as TextStyle,

    InputPicker: {
      fontSize: 14,
      lineHeight: 16,
      color: colors.palette.gre7A7,
      marginBottom: 0,
      fontFamily: fonts.medium
    } as TextStyle,

    DescriptionText: {
      fontSize: 10,
      fontFamily: fonts.regular,
      lineHeight: 12,
      color: colors.palette.grey8B,
      minHeight: 12,
      marginTop: 8
    } as TextStyle,

    BottomBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.greyDB
    } as ViewStyle,

    CancelButton: {
      backgroundColor: colors.palette.redAE3
    } as ViewStyle,

    CancelText: {
      color: colors.palette.white
    } as TextStyle,

    DescriptionRedText: {
      fontSize: 10,
      fontFamily: fonts.regular,
      lineHeight: 12,
      color: colors.palette.redAE3,
      minHeight: 12,
      marginTop: 8
    } as TextStyle,
    HeaderText: {
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.medium,
      color: colors.palette.grey373,
      marginBottom: 16
    },
    HeaderIcon: {
      height: 24,
      width: 24
    },
    PickerTextStyle: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.black10,
      justifyContent: 'space-between',
      paddingHorizontal: 12,
      paddingVertical: 16
    } as ViewStyle,
    PlaceholderPickerStyle: {
      borderColor: colors.palette.black10
    } as ViewStyle,

    PlaceholderStyle: {
      color: colors.palette.grey57
    } as TextStyle,

    ArrowIcon: {
      height: 20,
      width: 20,
      tintColor: colors.palette.greyA2
    },

    pickerStyles: {
      width: Device.screenWidth * 0.8,
      maxHeight: Device.screenHeight * 0.6
    } as ViewStyle,

    selectedText: {
      color: colors.palette.blue04
    },
    DialogText: {
      fontSize: 12,
      lineHeight: 15,
      color: colors.palette.greyFC
    },

    PickerContainer: {
      paddingHorizontal: 15,
      paddingBottom: 0
    },

    PickerModal: {
      justifyContent: 'center'
    }
  })
