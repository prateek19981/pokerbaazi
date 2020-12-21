import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

import { Device } from '@utils'

export const styles = StyleSheet.create({

  Container: {
    display: 'none',
    ...StyleSheet.absoluteFillObject,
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

  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  Button: {
    margin: 10,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  SubContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
    elevation: 10,
  } as ViewStyle,

})
