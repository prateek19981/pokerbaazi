import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Modal: {
      flexGrow: 1,
    } as ViewStyle,

    ModalContainer: {
      justifyContent: 'flex-end'
    } as ViewStyle,

    Container: {
      borderRadius: 16,
      backgroundColor: colors.inverseWhiteBlackColor,
    } as ViewStyle,

    HeaderLine: {
      marginTop: 8,
      borderTopWidth: 3,
      borderColor: colors.palette.grey9D,
      alignSelf: 'center',
      width: 25,
      borderRadius: 4,
      marginBottom: 23,
    } as ViewStyle,

    DataContainer: {
      flexGrow: 1,
      flexDirection: 'row',
      marginHorizontal: 27
    } as ViewStyle,

    InfoContainer: {
      flex: 1,
      marginLeft: 24
    } as ViewStyle,

    HeaderText: {
      fontSize: 18,
      lineHeight: 22,
      fontWeight: '600',
      color: isDark ? colors.palette.white : colors.palette.grey777
    } as TextStyle,

    DescriptionText: {
      fontSize: 10,
      lineHeight: 12,
      marginTop: 16,
      color: isDark ? colors.palette.white : colors.palette.grey777
    } as TextStyle,

    HowToPlayButton: {
      height: 37,
      width: Device.screenWidth - 94,
      alignSelf: 'center',
      marginTop: 24,
      marginBottom: 44,
      backgroundColor: colors.palette.green22,
      borderColor: colors.palette.green22,
    } as ViewStyle,

    ButtonTitle: {
      fontSize: 14,
      lineHeight: 16.8,
      color: colors.palette.white
    } as TextStyle,
  })
