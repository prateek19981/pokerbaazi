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
      marginBottom: 13,
      borderRadius: 16,
    } as ViewStyle,
    HeaderContainer: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    } as ViewStyle,
    ContentContainer: {
      flexDirection: 'row',
      paddingBottom: 21,
      paddingTop: 13,
      paddingLeft: 16,
      paddingRight: 16,
      justifyContent: 'space-between'
    } as ViewStyle,
    TextContainer: {
      justifyContent: 'center',
      paddingRight: 5,
      flex: 1
    } as ViewStyle,

    ContentTextStyle: {
      fontSize: 16,
      color: colors.palette.grey373,
      marginTop: 4
    } as TextStyle,

    ContentTextOrange: {
      color: colors.palette.blue67,
      fontSize: 24,
      fontFamily: fonts.bold
    } as TextStyle,
    ImageContainer: {
    } as ViewStyle,
    Icon: {
      width: 105,
      height: 99,
    } as ImageStyle,
    HandsIcon: {
      width: 67,
      height: 82,
    } as ImageStyle,
    ButtonWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingBottom: 37,
    } as ViewStyle,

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
      alignItems: 'center',
      justifyContent: 'center'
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
    Circle: {
      backgroundColor: colors.palette.yellowF7,
      width: 90,
      height: 90,
      borderRadius: 45,
      position: 'absolute'
    }
  })
