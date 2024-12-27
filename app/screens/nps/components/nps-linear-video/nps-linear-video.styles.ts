import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white008,
    marginBottom: 24
  } as ViewStyle,

  ContentContainer: {
    marginBottom: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden'
  } as ViewStyle,

  CardContainer: {
    backgroundColor: colors.palette.white004,
    flex: 1,
    flexDirection: 'row',
    height: 88
  } as ViewStyle,

  VideoBGImageContainer: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: colors.palette.white008
  } as ImageStyle,

  CardTimingDetails: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginHorizontal: 8,
    paddingBottom: 8
  } as ViewStyle,

  BigPlayVideoIcon: {
    width: 24,
    height: 24
  } as ImageStyle,

  VideoDurationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    height: 16,
    backgroundColor: colors.palette.black60,
    borderRadius: 4
  } as ViewStyle,

  VideoDuration: {
    color: colors.palette.white,
    fontSize: 10,
    fontWeight: '400',
    fontFamily: fonts.regular
  } as TextStyle,

  VideoDetailsContainer: {
    flex: 1,
    marginVertical: 13,
    marginHorizontal: 12
  } as ViewStyle,

  VideoTitle: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2
  } as TextStyle,

  VideoButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.white008,
    width: 87,
    height: 24,
    marginTop: 8,
    paddingHorizontal: 8,
    borderRadius: 4
  } as ViewStyle,

  VideoButtonText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white
  } as TextStyle,

  SmallPlayVideoIcon: {
    width: 16,
    height: 16
  } as ImageStyle
})
