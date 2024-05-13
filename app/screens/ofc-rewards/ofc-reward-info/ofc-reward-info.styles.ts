import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,

    InfoMainContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1,
      borderWidth: 1,
    } as ViewStyle,

    HeaderContainer: {
      backgroundColor: colors.palette.grayF6,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    } as ViewStyle,

    Dragger: {
      backgroundColor: colors.palette.black,
      height: 4,
      width: 52,
      alignSelf: 'center',
      marginTop: 8,
      marginBottom: 13,
      borderRadius: 16,
    } as ViewStyle,

    InfoHeadingTextContainer: {
      justifyContent: 'center',
      padding: 11,
      paddingLeft: 24,
    } as ViewStyle,

    InfoHeadingText: {
      color: colors.palette.black00,
      fontFamily: fonts.bold,
      fontSize: 16,
      lineHeight: 21,
    } as TextStyle,

    InfoSubContainer: {
      paddingTop: 10,
    } as ViewStyle,

    InfoBlock: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingBottom: 10,
      paddingTop: 11,
    } as ViewStyle,

    IconContainer: {
      width: 64,
      height: 64,
      backgroundColor: colors.palette.white,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 22,
      marginRight: 11,
    } as ViewStyle,

    Icon: {
      width: 64,
      height: 64,
    } as ImageStyle,

    InfoDetail: {
      backgroundColor: colors.palette.white00,
      flexWrap: 'wrap',
      flexDirection: 'row',
      flex: 1,
      paddingRight: 16,
    } as ViewStyle,

    InfoDetailText: {
      color: colors.palette.black212,
      fontFamily: fonts.regular,
      fontSize: 14,
      justifyContent: 'center',
    } as TextStyle,

    ButtonWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 47,
    } as ViewStyle,

    UnderstoodButton: {
      backgroundColor: colors.palette.green0F,
      width: 128,
      height: 36,
      borderRadius: 8,
      borderWidth: 0,
    } as ViewStyle,

    ButtonText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium,
    } as TextStyle,
  })
