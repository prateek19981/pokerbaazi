import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Row: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    ModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,

    DetailsContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
      paddingHorizontal: 16,
      paddingTop: 22,
      paddingBottom: 24,
    } as ViewStyle,

    InfoDetailText: {
      color: colors.palette.black212,
      fontSize: 16,
      marginBottom: 16,
      lineHeight: 24,
      fontFamily: fonts.medium,
    } as TextStyle,

    ButtonMarginRight: {
      marginRight: 16,
    } as ViewStyle,

    ButtonStyle: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.blue6733,
      borderWidth: 1,
      height: 48,
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 8,
      flex: 1,
      paddingHorizontal: 8,
    } as ViewStyle,

    ButtonText: {
      color: colors.palette.blue04,
      fontSize: 14,
      fontFamily: fonts.regular,
      lineHeight: 24,
    } as TextStyle,

    ButtonIcon: {
      height: 32,
      width: 32,
      marginRight: 12,
    } as ImageStyle,
  })
