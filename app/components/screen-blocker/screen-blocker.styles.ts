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
    zIndex: 20,
    elevation: 10,
    opacity: 1,
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
  } as ViewStyle,

  MessageText: {
    fontSize: 16,
    color: colors.palette.white,
    marginTop: 20,
    textAlign: 'center',
    width: '70%',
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
  } as TextStyle,

  BottomViewContainer: {
    position: 'absolute',
    alignItems: 'center',
    bottom: 100,
  } as ViewStyle,

  SecuredByContainer: {
    flexDirection: 'row',
    paddingHorizontal: 30,
    alignItems: 'center',
  } as ViewStyle,

  TickIcon: {
    height: 10,
    width: 10,
    marginEnd: 5,
  } as ImageStyle,

  SecuredByText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    opacity: 0.7
  } as TextStyle,

  FairPlayContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    width: '70%',
  } as ViewStyle,

  BulbImage: {
    height: 40,
    width: 40,
  } as ImageStyle,

  FairPlayImage: {
    height: 35,
    width: 102,
    marginTop: 10,
  } as ViewStyle,

  FairPlayText: {
    flex: 1,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,
})
