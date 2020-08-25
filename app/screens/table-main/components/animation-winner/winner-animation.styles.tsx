import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    width: 60,
    height: 60,
  } as ViewStyle,
  CloudBlob: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,
  Particle: {
    position: 'absolute',
    width: 10,
    height: 10,
    left: '50%',
    top: '50%',
    marginLeft: -10,
    marginTop: -10,
    zIndex: 200
  } as ViewStyle,
  WinnerImage: {
    height: 120,
    left: -30,
    position: 'absolute',
    top: -30,
    width: 120,
    zIndex: 100,
  } as ImageStyle,

  AmountTextContainer: {
    width: 60,
    height: 60,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  AmountText: {
    color: colors.palette.yellowE3,
    fontFamily: 'FiraSans-Medium',
    fontSize: 16,
    zIndex: 110,
  } as TextStyle,
})
