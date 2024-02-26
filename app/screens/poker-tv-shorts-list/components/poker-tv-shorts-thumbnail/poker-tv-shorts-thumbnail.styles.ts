import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    width: Device.windowWidth * 0.28,
    borderRadius: 8,
    marginLeft: 16,
    marginTop: 16,
    overflow: 'hidden',
  },
  ImageCover: {
    width: Device.windowWidth * 0.28,
    height: Device.windowWidth * 0.49,
    justifyContent: 'flex-end',
  },
  PlayIcon: {
    height: 28,
    width: 28,
    marginLeft: 8,
  },
  TitleContainer: {
    marginTop: -4,
    paddingHorizontal: 8,
    paddingRight: 12,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingTop: 8
  },
  Title: {
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.whiteFF,
    fontFamily: fonts.regular,
    fontWeight: '400',
  },
  BannerImageStyle: { borderRadius: 8 }
})
