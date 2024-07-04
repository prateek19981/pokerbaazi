import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    InfoModalContainer: {
      justifyContent: 'flex-end',
    } as ViewStyle,
    MainContainer: {
      backgroundColor: colors.palette.white,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    } as ViewStyle,
    Dragger: {
      backgroundColor: colors.palette.black,
      height: 4,
      width: 52,
      alignSelf: 'center',
      marginTop: 8,
      borderRadius: 16,
    } as ViewStyle,
    HeaderContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    } as ViewStyle,
    ContentContainer: {
      flexDirection: 'row',
      paddingBottom: 6,
      justifyContent: 'space-between',
      paddingTop: 14,
    } as ViewStyle,
    TextContainer: {
      paddingRight: 5,
      paddingTop: 22,
      paddingLeft: 16,
    } as ViewStyle,
    ImageContainer: {
      paddingRight: 16,
    } as ViewStyle,
    Icon: {
      width: 128,
      height: 112,
    } as ImageStyle,
    ButtonWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingBottom: 37,
    } as ViewStyle,

    ContentMainTextStyle: {
      fontSize: 20,
      fontFamily: fonts.bold,
    } as TextStyle,

    ButtonLeftContainer: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      marginRight: 8,
    } as ViewStyle,
    ButtonRightContainer: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      backgroundColor: colors.palette.blue04,
      marginLeft: 8,
    } as ViewStyle,

    ButtonLeftTitle: {
      color: colors.palette.blue04,
      fontSize: 16,
      fontFamily: fonts.semibold,
    } as TextStyle,
    ButtonRightTitle: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.semibold,
    } as TextStyle,

    BlindIcon: {
      width: 16,
      height: 16,
    } as ImageStyle,
    TextTypes: {
      fontSize: 12,
      color: colors.palette.black212,
    } as TextStyle,
    TextPoints: {
      fontSize: 12,
      color: colors.palette.black80,
      fontFamily: fonts.bold,
      marginLeft: 4,
    } as TextStyle,
    SubContentContainer: {
      flexDirection: 'row',
      paddingTop: 10,
      alignItems: 'center'
    } as ViewStyle,
  })
