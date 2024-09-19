import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blue04,
    alignItems: 'center',
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16
  },
  Image: {
    width: 94,
    height: 117,
    marginBottom: 6
  },
  Heading: {
    fontSize: 24,
    fontFamily: fonts.bold,
    lineHeight: 24,
    marginVertical: 10,
    color: colors.palette.white
  },
  Description: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingVertical: 4,
    paddingHorizontal: 20,
    textAlign: 'center',
    marginBottom: 30
  },
  Gradient: {
    width: Device.screenWidth,
    height: Device.screenWidth / 2,
    position: 'absolute',
    bottom: 0
  }
})
