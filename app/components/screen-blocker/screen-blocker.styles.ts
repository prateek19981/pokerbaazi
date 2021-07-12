import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    display: 'none',
    position: 'relative',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    height: Device.screenHeight,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black35,
    zIndex: 20,
    elevation: 10,
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  MessageText: {
    width: '80%',
    fontSize: 16,
    color: colors.palette.white,
    marginTop: 20,
    textAlign: 'center',
  } as TextStyle,

  PokerBaaziImage: {
    height: 63,
    width: 72,
  } as ImageStyle,

  GameTypeImage: {
    display: 'none',
    height: 150,
    width: 184,
  } as ImageStyle,

  ButtonContainer: {
    height: 50,
    overflow: 'hidden'
  } as ViewStyle,

  Button: {
    display: 'none',
    margin: 10,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle

})
