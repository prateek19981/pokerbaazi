import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  TopContainer: {
    marginBottom: 8
  } as ViewStyle,

  Header: {
    paddingTop: 0
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.black00,
    alignItems: 'center'
  } as ViewStyle,

  ContentContainer: {
    flex: 1
  } as ViewStyle,

  CardContainer: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white004,
    height: 156,
    width: (Device.screenWidth - 48) / 2,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    marginHorizontal: 8
  } as ViewStyle,

  VideoBGImageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    height: 88,
    justifyContent: 'flex-end',
    borderWidth: 0.5,
    borderColor: colors.palette.white008
  } as ImageStyle,

  BigPlayVideoIcon: {
    width: 24,
    height: 24,
    marginLeft: 8,
    marginBottom: 8
  } as ImageStyle,

  VideoDetailsContainer: {
    padding: 8,
    height: 68,
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  VideoDurationContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: 4,
    height: 16,
    backgroundColor: colors.palette.white008,
    borderRadius: 4
  } as ViewStyle,

  VideoDuration: {
    color: colors.palette.white,
    fontSize: 10,
    fontWeight: '400',
    fontFamily: fonts.regular
  } as TextStyle,

  VideoTitle: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2,
    marginBottom: 8
  } as TextStyle
})
