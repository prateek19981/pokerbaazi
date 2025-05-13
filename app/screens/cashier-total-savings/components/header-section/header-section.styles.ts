import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
import { HEADER_HEIGHT } from '@constants'

export const styles = StyleSheet.create({
  MainContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 240,
    width: Device.screenWidth
  },
  BodyStyle: {
    marginTop: HEADER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center'
  },
  Image: {
    width: 74,
    height: 75,
    flexShrink: 0
  },
  Heading: {
    fontSize: 20,
    fontFamily: fonts.bold,
    lineHeight: 24,
    marginTop: 16,
    color: colors.palette.white,
    textAlign: 'center',
    alignSelf: 'center'
  },
  Description: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingTop: 4,
    paddingHorizontal: 20,
    textAlign: 'center',
    alignSelf: 'center'
  }
})
