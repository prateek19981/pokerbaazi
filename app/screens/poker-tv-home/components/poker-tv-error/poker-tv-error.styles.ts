import { fonts, palette } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  HeaderContainer: {
    position: 'absolute',
    top: 0,
    backgroundColor: palette.black0F,
    zIndex: 1
  } as ViewStyle,
  Container: { flex: 1, backgroundColor: palette.black0F, justifyContent: 'center', alignItems: 'center' },
  BannerThumbnail: { height: 88, width: 88, marginBottom: 4 },
  SomethingText: { fontFamily: fonts.medium, color: palette.white, fontSize: 18, marginTop: 4 },
  PleaseText: { color: palette.greyBDB, marginTop: 4 },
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
