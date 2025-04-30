import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ButtonContainerStyle: {
    maxWidth: WIDTH - 36,
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'space-between',
    borderWidth: 0.5,
    borderRadius: WIDTH_SCALE * 64,
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.grey373,
    zIndex: 2,
    overflow: 'hidden'
  } as ViewStyle,

  ButtonStyle: {
    height: '100%',
    alignItems: 'center', justifyContent: 'center',
    paddingVertical: 12,
    flexDirection: 'row',
    paddingHorizontal: 16, borderRightWidth: 0.5, borderColor: colors.palette.yellowFFD5912
  } as ViewStyle,

  ButtonTextStyle: {
    fontSize: 12,
    color: colors.palette.white,
    lineHeight: 16,
    fontFamily: fonts.medium,
    textAlign: 'left'
  }as TextStyle,

  MoreButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4
  },

  MoreButtonStyle: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    lineHeight: 16,
    textAlign: 'left',
    marginRight: 2
  },

  FlatlistContainer: { } as ViewStyle,
  RedDotIcon: {
    height: 12,
    aspectRatio: 1,
    marginRight: 4,
    alignSelf: 'center'
  } as ImageStyle
})
