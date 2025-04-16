import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 780
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    height: 100,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingBottom: 5,
    paddingHorizontal: 16,
    marginBottom: 25,
    borderColor: colors.palette.grey313,
    borderWidth: 0.6,
    overflow: 'hidden'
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
    fontSize: 20,
    color: colors.palette.goldFF,
    fontFamily: fonts.semibold,
    alignSelf: 'flex-start'
  },

  SubText: {
    fontSize: 12,
    color: colors.palette.white,
    marginTop: 4,
    fontFamily: fonts.medium
  },

  BraceletImage: { height: '100%', width: '100%' }
})
