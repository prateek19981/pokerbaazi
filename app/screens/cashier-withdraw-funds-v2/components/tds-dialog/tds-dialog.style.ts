import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ModalContainer: {} as ViewStyle,

    Container: {} as ViewStyle,

    AlertIconContainer: {
      alignItems: 'center',
      position: 'absolute',
      right: 0,
      left: 0,
      zIndex: 1,
    } as ViewStyle,

    AlertInfoContainer: {
      marginTop: 38,
      backgroundColor: isDark ? colors.palette.black1C : colors.palette.white,
      marginHorizontal: 16,
      borderRadius: 16,
    } as ViewStyle,

    InfoContainer: {
      marginTop: 50,
      marginBottom: 30,
      marginHorizontal: 20,
      minHeight: Device.verticalScale(100),
      justifyContent: 'space-between',
    } as ViewStyle,

    DataContainer: {
      marginBottom: 24,
    } as ViewStyle,

    TitleText: {
      fontFamily: fonts.medium,
      color: colors.inverseBlackWhiteColor,
      fontSize: 18,
      lineHeight: 24,
      textAlign: 'center',
    } as TextStyle,

    InfoText: {
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.grey71,
      fontSize: 15,
      lineHeight: 19,
      marginTop: 14,
    } as TextStyle,

    InfoValueText: {
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.black,
      fontSize: 15,
      lineHeight: 19,
      marginTop: 2,
    } as TextStyle,

    NoteText: {
      fontFamily: fonts.regular,
      color: colors.palette.redC6B,
      fontSize: 10,
      lineHeight: 13,
      marginBottom: 11,
      textAlign: 'center',
    } as TextStyle,

    ButtonWrapper: {
      flexDirection: 'row',
    } as ViewStyle,

    ButtonsBetweenMargin: {
      marginLeft: 20,
    } as ViewStyle,

    ButtonContainer: {
      height: 40,
      borderRadius: 5,
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      backgroundColor: colors.palette.blue04,
    } as ViewStyle,

    ButtonText: {
      fontFamily: fonts.regular,
      color: colors.palette.white,
      fontSize: 16,
    } as TextStyle,
  })
