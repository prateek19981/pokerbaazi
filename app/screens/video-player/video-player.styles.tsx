import { Device } from "@baazi-games/rn-utils-device"
import { fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
  VideoErrorMessage: {
    backgroundColor: colors.palette.white,
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  } as ViewStyle,
  Title: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: colors.palette.grey41,
  } as TextStyle,
  ContentContainer: {
    flex: 1,
    paddingHorizontal: 17,
    marginTop: 22,
  } as ViewStyle,

  DescriptionHeading: {
    fontFamily: fonts.medium,
    opacity: 0.5,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 24,
    color: colors.palette.grey41,
  } as TextStyle,

  VideoContainer: {
    backgroundColor: colors.palette.black00,
    height: Device.horizontalScale(211),
  } as ViewStyle,

  Description: {
    lineHeight: 20,
    fontSize: 12,
    color: colors.palette.grey41,
  } as TextStyle,
})
