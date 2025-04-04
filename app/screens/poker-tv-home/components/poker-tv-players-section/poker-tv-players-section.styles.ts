import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    marginBottom: 24,
    width: WIDTH
  } as ViewStyle,
  ContainerCategory: {
    marginBottom: 24,
    width: WIDTH,
    backgroundColor: palette.whiteT04,
    paddingVertical: 24,
    paddingHorizontal: 16
  },
  HeaderContainer: {
    padding: 16,
    paddingTop: 0
  },
  Title: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.semibold,
    lineHeight: 24
  },
  ItemContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  ImageContainer: {
    borderRadius: 50,
    width: 92 * WIDTH_SCALE,
    height: 92 * WIDTH_SCALE,
    borderWidth: 0.5,
    borderColor: colors.palette.white12,
    backgroundColor: colors.palette.grey373,
    marginBottom: 4,
    overflow: 'hidden'
  },
  ProfileImageStyle: {
    width: '100%',
    height: '100%'
  },
  NameStyle: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 10,
    marginTop: 8,
    color: colors.palette.greyBDB
  },

  FlatlistContainer: { paddingLeft: 16 } as ViewStyle,
  OuterContainer: {} as ViewStyle
})
