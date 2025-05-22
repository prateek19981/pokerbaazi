import { StyleSheet } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 780
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({

  card: {
    backgroundColor: colors.palette.whiteT04,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.palette.brown312
  },
  avatar: {
    width: 42 * WIDTH_SCALE,
    height: 42 * WIDTH_SCALE,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 12
  },
  username: {
    fontSize: 13,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginBottom: 4
  },
  state: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey9D,
    marginTop: 2
  },
  separator: {
    width: '100%',
    height: 1,
    marginVertical: 8
  },
  years: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grayF6,
    marginBottom: 8,
    textAlign: 'center'
  },
  cta: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  clickableCard: {
    width: '100%'
  },
  ctaCard: {
    flex: 1,
    backgroundColor: colors.palette.grey004,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingTop: 8,
    alignItems: 'center'
  },
  ctaText: {
    paddingVertical: 8,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white
  },
  Seperator: {
    height: 8,
    width: '80%',
    marginVertical: 6
  }
})
