import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const aspectRatio = 360 / 411

export const styles = StyleSheet.create({
  ButtonContainerStyle: {
    maxWidth: WIDTH - 36,
    height: 40,
    position: 'absolute',
    bottom: Device.OS === 'android' ?  96 * WIDTH_SCALE : 110 * WIDTH_SCALE,
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
    borderWidth: 0.5,
    borderRadius: 64,
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.grey373,
    zIndex: 2,
    paddingHorizontal: 16
  } as ViewStyle,

  ButtonStyle: {
    borderRadius: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonTextStyle: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'left'
  }as TextStyle,

  MoreButtonStyle: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginRight: 2
  },

  ButtonBorder: {
    width: 1, borderWidth: 0.5, marginVertical: 8, borderColor: colors.palette.yellowFFD59, opacity: 0.1, marginHorizontal: 16
  },

  ExpandableButtonStyle: {
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    width: 160 * WIDTH_SCALE,
    height: 48 * WIDTH_SCALE,
    backgroundColor: colors.palette.blackH24,
    margin: 4 * WIDTH_SCALE
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalViewContainer: {
    width: WIDTH,
    maxHeight: WIDTH / aspectRatio,
    paddingHorizontal: 12 * WIDTH_SCALE,
    paddingTop: 12 * WIDTH_SCALE,
    backgroundColor: colors.palette.grey373,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  } as ViewStyle,

  IconStyle: {padding: 4, backgroundColor: colors.palette.white004, borderRadius: 4, margin: 8} as ViewStyle,

  IconImage: { width: 24 * WIDTH_SCALE, height: 24 * WIDTH_SCALE}as ImageStyle,

  TextContainer: {width: 100} as ViewStyle,

  FlatlistContainer: { marginBottom: 126 } as ViewStyle
})
