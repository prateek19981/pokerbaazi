import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 780
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ContainerWrapper: {
    backgroundColor: palette.blueE1E,
    marginHorizontal: 16,
    paddingBottom: 5,
    marginBottom: 25,
    borderRadius: 16
  },
  Container: {
    height: 100,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    alignItems: 'center',
    borderColor: colors.palette.grey313,
    borderWidth: 0.6,
    overflow: 'hidden'
  },

  ContainerBottomText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    textAlign: 'center',
    color: palette.grey9D,
    marginTop: 8,
    marginBottom: 4
  },

  BgImage: {
    justifyContent: 'space-between',
    borderRadius: 16
  },

  Bracelet: {
    top: 20,
    width: 107,
    resizeMode: 'cover'
  },

  TextContainer: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 16
  },

  TitleText: {
    fontSize: 12,
    color: colors.palette.goldFF,
    fontFamily: fonts.regular,
    alignSelf: 'flex-start'
  },

  SubText: {
    fontSize: 14,
    color: colors.palette.goldFF,
    marginTop: 4,
    fontFamily: fonts.semibold
  },

  BraceletImage: { height: '100%', width: '100%' }
})
