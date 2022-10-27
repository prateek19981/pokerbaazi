import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    ContainerStyle: {
      justifyContent: 'flex-end',
    } as ViewStyle,

    HeaderNotch: {
      height: 4,
      width: 38,
      backgroundColor: colors.palette.white,
      alignSelf: 'center',
      marginBottom: 5,
      borderRadius: 16,
    } as ViewStyle,

    ModalContainer: {
      minHeight: Device.screenHeight * 0.5,
      width: Device.screenWidth,
      backgroundColor: colors.palette.blue092,
      borderTopRightRadius: 32,
      borderTopLeftRadius: 32,
    } as ViewStyle,

    Heading: {
      marginTop: 26,
      fontSize: 16,
      color: colors.palette.white,
      fontFamily: fonts.semibold,
    } as TextStyle,

    Divider: {
      marginTop: 16,
      height: 1,
      width: Device.screenWidth - 64,
      backgroundColor: colors.palette.blue1C3A,
    } as ViewStyle,

    HeaderSection: {
      alignItems: 'center',
    } as ViewStyle,

    DataSection: {
      marginHorizontal: 34,
      marginTop: 15,
      minHeight: 200,
      paddingBottom: 70,
    } as ViewStyle,

    SectionContainer: {
      flex: 1,
    } as ViewStyle,

    SectionHeading: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: colors.palette.white,
      marginTop: 15,
      marginBottom: 5,
      textTransform: 'capitalize',
    } as TextStyle,

    SubHeading: {
      fontSize: 14,
      fontFamily: fonts.medium,
      color: colors.palette.white,
      marginTop: 10,
      marginBottom: 5,
    } as TextStyle,

    ListItem: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: colors.palette.white,
      marginBottom: 5,
      textTransform: 'uppercase',
    } as TextStyle,
  })
