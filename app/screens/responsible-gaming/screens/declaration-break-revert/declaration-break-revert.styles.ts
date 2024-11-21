import { Device } from '@baazi-games/rn-utils-device'
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { Colors, fonts } from '@theme'

export const makeStyles = (colors: Colors): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: colors.palette.white
    } as ViewStyle,

    ScrollView: {
      flex: 1,
      paddingHorizontal: 16,
      paddingVertical: 16
    } as ViewStyle,

    LoaderContainer: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      right: 0,
      left: 0
    } as ViewStyle,

    UserText: {
      fontSize: 12,
      fontFamily: fonts.bold,
      color: colors.palette.black212
    } as TextStyle,

    DeclarationIconContainer: {
      paddingTop: 8,
      paddingBottom: 16,
      width: '100%',
      alignItems: 'center'
    },

    DeclarationIcon: {
      width: 76,
      height: 76
    },

    DeclarationText: {
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.palette.grey646,
      paddingTop: 8,
      paddingBottom: 18
    } as TextStyle,

    DataContainerWithoutBorder: {
      padding: 2,
      paddingVertical: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderBottomWidth: 0,
      borderColor: colors.palette.black
    } as ViewStyle,

    ButtonContainer: {
      height: 48,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 18,
      backgroundColor: colors.palette.blue04,
      width: '100%',
      alignSelf: 'center'
    } as ViewStyle,

    DisableButton: {
      backgroundColor: colors.palette.greyDB
    } as ViewStyle,

    ButtonText: {
      fontFamily: fonts.regular,
      color: colors.palette.white,
      fontSize: 16
    } as TextStyle,

    FooterText: {
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 16,
      color: colors.palette.grey8B,
      textAlign: 'center',
      paddingHorizontal: 16,
      paddingTop: 12
    } as TextStyle,

    TermsContainer: {
      backgroundColor: colors.palette.white
    } as TextStyle,

    TermsTitle: {
      fontFamily: fonts.bold,
      fontSize: 12,
      lineHeight: 16,
      paddingBottom: 16
    } as TextStyle,

    TermsText: {
      fontFamily: fonts.regular,
      fontSize: 12,
      paddingBottom: 20,
      color: colors.palette.grey646
    } as TextStyle,

    FooterContainer: {
      paddingHorizontal: 16,
      paddingTop: 15,
      paddingBottom: 20,
      backgroundColor: colors.palette.white,
      elevation: 25,
      shadowColor: colors.palette.shadowColor,
      ...(Device.isIOS
        ? {
          shadowOffset: {
            width: 0,
            height: -1
          },
          shadowOpacity: 0.1,
          shadowRadius: 10
        }
        : {})
    } as ViewStyle,

    BoldText: {
      fontFamily: fonts.bold,
      color: colors.palette.black212
    } as TextStyle,

    CheckBoxContainer: {
      flexDirection: 'row',
      marginBottom: 32
    } as ViewStyle,

    CheckBox: {
      height: 24,
      width: 24,
      marginRight: 8
    } as ImageStyle,

    AcceptText: {
      flex: 1,
      fontSize: 12,
      fontFamily: fonts.regular,
      color: colors.palette.grey646
    } as TextStyle,

    TermsTextLink: {
      fontFamily: fonts.regular,
      fontSize: 12,
      paddingBottom: 20,
      color: colors.palette.blue04,
    } as TextStyle,

    CancelButton: {
      borderWidth: 2,
      borderColor: colors.palette.black212
    } as ViewStyle,

    CancelText: {
      color: colors.palette.blue67
    } as TextStyle
  })
