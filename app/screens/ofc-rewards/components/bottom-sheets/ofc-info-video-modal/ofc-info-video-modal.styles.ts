import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const BANNER_WIDTH = Device.screenWidth - 32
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
      paddingHorizontal: 16,
    } as ViewStyle,

    InfoHeadingText: {
      color: colors.palette.black00,
      fontFamily: fonts.semibold,
      fontSize: 18,
    } as TextStyle,

    ButtonWrapper: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 47,
    } as ViewStyle,

    ButtonLeftContainer: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      marginRight: 8,
      marginLeft: 16,
    } as ViewStyle,
    ButtonRightContainer: {
      backgroundColor: colors.palette.blue04,
      flex: 1,
      height: 48,
      borderRadius: 8,
      marginLeft: 8,
      marginRight: 16,
    } as ViewStyle,

    ButtonLeftTitle: {
      fontSize: 16,
      fontFamily: fonts.semibold,
    } as TextStyle,
    ButtonRightTitle: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.semibold,
    } as TextStyle,
    InfoSubHeadingText: {
      fontSize: 12,
      color: colors.palette.black80,
      paddingHorizontal: 16,
      paddingBottom: 16,
    },
    VideoContainer: {
      width: BANNER_WIDTH,
      marginHorizontal: 16,
      borderRadius: 8,
      marginBottom: 16,
      height: (BANNER_WIDTH * 184) / 328
    },
    VideoImage: {
      width: "100%",
      height: "100%"
    }
  })
