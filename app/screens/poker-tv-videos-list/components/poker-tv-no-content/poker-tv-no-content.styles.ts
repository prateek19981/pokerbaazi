import { fonts, palette } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingVertical: 30,
    backgroundColor: palette.black0F,
    justifyContent: 'center',
    alignItems: 'center'
  },
  BannerThumbnail: {
    height: 152 * WIDTH_SCALE,
    width: 152 * WIDTH_SCALE
  },
  Desc: { color: palette.greyBDB, marginTop: 8, fontSize: 14, lineHeight: 20, textAlign: 'center' },
  Title: { fontFamily: fonts.medium, color: palette.white, marginTop: 4, fontSize: 18, lineHeight: 24 }
})
