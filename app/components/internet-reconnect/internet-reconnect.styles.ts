import { StyleSheet, ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../theme'

export const styles = StyleSheet.create({

  ParentView: {
    top: '14%',
    flex: 1,
    position: 'absolute',
    alignItems: 'center',
    alignSelf: 'center',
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
