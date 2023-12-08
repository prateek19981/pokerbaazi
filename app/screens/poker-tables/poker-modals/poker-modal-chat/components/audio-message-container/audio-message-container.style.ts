import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  CircularWrapper: {
    position: 'relative',
    overflow: 'hidden',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  MusicControlIcon: {
    height: 10,
    width: 10,
    resizeMode: 'contain',
  } as ImageStyle,

  MusicControlButton: {
    position: 'absolute',
    zIndex: 100,
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height: 40,
  } as ViewStyle,

  DurationContainer: {
    height: 16,
    width: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    marginLeft: 10,
  },

  DurationText: { fontSize: 10 },
})
