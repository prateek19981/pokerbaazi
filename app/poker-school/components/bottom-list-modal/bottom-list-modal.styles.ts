import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '../../../utils/device'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  PlaylistModal: {
    height: Device.screenHeight - Device.verticalScale(211),
    backgroundColor: colors.palette.white,
    bottom: 0,
    justifyContent: 'center',
  } as ViewStyle,

  StickyBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.greyE1,
    height: 70
  } as ViewStyle,

  Image: {
    height: 70,
    width: 70
  } as ImageStyle,

  TextContainer: {
    paddingHorizontal: 18
  } as ViewStyle,

  Title: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  SubTitle: {
    fontFamily: fonts.regular,
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  ArrowIcon: {
    transform: [{ rotate: '-90deg' }]
  } as ImageStyle

})
