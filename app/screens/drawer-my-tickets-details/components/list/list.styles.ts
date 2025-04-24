import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors, isDark) =>
  StyleSheet.create({
    Container: {
      flex: 1,
      marginTop: 0
    } as ViewStyle,

    EmptyListComponent: {
      justifyContent: 'center',
      alignItems: 'center',
      width: Device.screenWidth,
      position: 'absolute'
    } as ViewStyle,
    HeaderContainer: {
      alignContent: 'center',
      justifyContent: 'space-between',
      flexDirection: 'row',
      paddingTop: 20,
      marginHorizontal: 20,
      paddingBottom: 9
    } as ViewStyle,

    HeaderListComponent: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black,
      alignSelf: 'center'
    } as ViewStyle,

    ResetTextStyle: {
      color: colors.palette.blue04,
      fontSize: 12
    } as TextStyle,

    ButtonStyle: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      height: 32,
      paddingHorizontal: 10
    } as ViewStyle,

    ResetStyle: {
      backgroundColor: colors.palette.transparent,
      borderWidth: 1,
      borderColor: colors.palette.blue04
    } as ViewStyle
  })
