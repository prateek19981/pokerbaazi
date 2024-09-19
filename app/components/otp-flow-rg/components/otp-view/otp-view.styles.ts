import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any): StyleSheet.NamedStyles<ObjectType> =>
  StyleSheet.create({
    // OTP Component Styling
    NumberView: {
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 28
    } as ViewStyle,

    HiddenTextInputContainer: {
      position: 'absolute',
      left: 0,
      bottom: 0,
      right: 0,
      top: 0,
      width: '100%',
      color: colors.palette.green00,
      lineHeight: 1,
      fontSize: 1,
      zIndex: 100
    } as ViewStyle,

    TextInput: {
      flex: 1,
      marginHorizontal: 24,
      fontSize: 1,
      lineHeight: 0,
      backgroundColor: colors.palette.transparent,
      color: colors.palette.transparent
    } as TextStyle,

    ContainerView: {
      flexDirection: 'row'
    } as ViewStyle,

    TextOutput: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-evenly'
    } as TextStyle,

    OutputView: {
      height: 32,
      width: 36,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.greyBF,
      borderWidth: 1,
      justifyContent: 'center'
    } as ViewStyle,

    OutputText: {
      color: colors.palette.black,
      fontSize: 20,
      textAlign: 'center'
    } as TextStyle
  })
