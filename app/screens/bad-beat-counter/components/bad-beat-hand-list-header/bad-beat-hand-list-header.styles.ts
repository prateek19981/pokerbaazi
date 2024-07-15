import { colors } from "@theme"
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Main: {
    flexDirection: 'row',
    width: '100%',
    aspectRatio: 10,
    backgroundColor: colors.palette.blueF1E,
  } as ViewStyle,

  ImageContainer: {
    width: '50%',
    aspectRatio: 3.5,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Image: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.blueF1E,
  } as ImageStyle,

  ImageSelected: {
    width: '50%',
    height: '50%',
    backgroundColor: colors.palette.transparent,
  } as ImageStyle,

  VideoPlayer: {
    width: '100%',
    aspectRatio: 7.01,
    position: 'absolute',
    top: 2,
    borderTopRightRadius: 10,
  } as ViewStyle

})
