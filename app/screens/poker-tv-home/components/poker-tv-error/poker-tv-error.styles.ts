import { fonts, palette } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: { flex: 1, backgroundColor: palette.black0F, justifyContent: 'center', alignItems: 'center' },
  BannerThumbnail: { height: 88, width: 88, marginBottom: 4 },
  SomethingText: { fontFamily: fonts.medium, color: palette.white, fontSize: 18, marginTop: 4 },
  PleaseText: { color: palette.greyBDB, marginTop: 8 },
  ButtonContainer: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: 136,
    backgroundColor: palette.green0F,
    marginTop: 24
  },
  OkayText: { color: palette.white }
})
