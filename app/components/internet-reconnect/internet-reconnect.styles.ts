import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: '40%',
    alignItems: 'center',
    backgroundColor: colors.palette.black15,
    zIndex: 2,
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  AnimatedParentView: {
    backgroundColor: colors.palette.white,
    height: 123,
    width: 114,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Progress: {
    width: 72,
    height: 72,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LoadingText: {
    fontSize: 16,
    color: colors.palette.white,
  } as TextStyle,

  PokerBaaziImage: {
    height: 63,
    width: 72,
  } as ImageStyle,

  LogoText: {
    fontSize: 25,
    color: colors.palette.white,
    lineHeight: 46,
    fontWeight: '600',
  } as TextStyle,

  LogoSuperscriptText: {
    fontSize: 8,
    color: colors.palette.white,
    lineHeight: 22,
    fontWeight: '600',
  } as TextStyle,
})
