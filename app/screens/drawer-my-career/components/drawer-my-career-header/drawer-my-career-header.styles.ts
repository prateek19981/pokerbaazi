import { fonts } from "@theme";
import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from "react-native";

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
    Container: {

    } as ViewStyle,

    HeaderContainer: {
        // height: 255
    } as ViewStyle,

    ImageDesign: {
        // width: 376,
        // height: 255
      } as ImageStyle,

    IconBack: {
      height: 32,
      width: 32,
      position: 'absolute',
      top: 52,
      left: 22,
      zIndex: 12
    } as ViewStyle,

    BackgroundImage: {
        width: '100%',
        // height: '100%',
        // justifyContent: 'flex-end'
      } as ViewStyle,

      HeaderUserDetails: {
        height: 66,
        justifyContent: 'space-between',
        paddingTop: 8,
        paddingBottom: 6
      } as ViewStyle,

      UserNamePhoneDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 25
      } as ViewStyle,

      UserName: {
          fontFamily: fonts.medium,
          fontSize: 16,
          fontWeight: '500',
          lineHeight: 20,
          color: colors.palette.white
      } as TextStyle,

      PhoneNoContainer: {
        flexDirection: 'row',
      } as ViewStyle,

      PhoneNo: {
        fontFamily: fonts.regular,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        color: colors.palette.white,
        marginLeft: 6
      } as TextStyle,

      UserLocationPlayingStatus: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 25
      } as ViewStyle,

      LocationContainer: {
        flexDirection: 'row',
      } as ViewStyle,

      Location: {
        fontFamily: fonts.regular,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 15,
        color: colors.palette.white,
        marginLeft: 6
    } as TextStyle,

    PlayingStatusContainer: {
        flexDirection: 'row',
      } as ViewStyle,

    PlayingStatus: {
        fontFamily: fonts.regular,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 15,
        color: colors.palette.white,
        marginLeft: 6
      } as TextStyle,

    HeaderTitle: {
      fontSize: 16,
      color: 'white',
      lineHeight: 24,
      left: 120,
      marginTop: 4,
      position: 'absolute',
      top: 52
    } as TextStyle,

    BgImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      width: null,
    } as ImageStyle,

    OverlayView: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      backgroundColor: 'black',
    }
  })
