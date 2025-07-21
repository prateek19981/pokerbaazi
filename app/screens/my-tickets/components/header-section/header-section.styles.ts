import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { HEADER_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    top: 0
  } as ViewStyle,

  MainContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
    backgroundColor: colors.palette.blue04,
    width: Device.screenWidth
  } as ImageStyle,

  HeaderTicket: {
    width: 256,
    height: 180
  } as ImageStyle,

  BodyStyle: {
    gap: 2,
    marginBottom: 24
  } as ViewStyle,

  Image: {
    width: 74,
    height: 75,
    flexShrink: 0
  } as ImageStyle,

  MiniHeader: {
    height: HEADER_HEIGHT,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 12,
    position: 'absolute',
    width: '100%'
  } as ViewStyle,

  MiniHeading: {
    color: colors.palette.white,
    fontSize: 18
  } as TextStyle,

  Heading: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    alignSelf: 'center'
  } as TextStyle,

  Description: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingTop: 4,
    textAlign: 'center'
  } as TextStyle
})
