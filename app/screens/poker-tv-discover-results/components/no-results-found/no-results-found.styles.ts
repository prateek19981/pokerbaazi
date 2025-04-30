import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  NoResultContainer: {
    padding: 16,
    marginTop: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white004,
    borderRadius: 12
  } as ViewStyle,
  NoResultImageContainer: {
    width: 32,
    height: 32,
    marginRight: 8
  } as ViewStyle,
  NoResultImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  } as ImageStyle,
  NoResultTextContainer: {
    width: 256 * WIDTH_SCALE,
    flexDirection: 'row',
    overflow: 'hidden'
  } as ViewStyle,
  NoResultText: {
    color: colors.palette.greyF29,
    fontSize: 12
  } as TextStyle,
  NoResultHighlightedText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    flexShrink: 1
  } as TextStyle
})
