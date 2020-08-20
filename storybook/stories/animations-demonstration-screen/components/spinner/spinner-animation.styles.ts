import { Dimensions, ImageStyle, Platform, StyleSheet, TextStyle } from 'react-native'
import { colors } from '../../../../../app/theme'

const seatAvatarRadius = 60

export const styles = StyleSheet.create({
  avatarFilter: {
    backgroundColor: colors.palette.black,
    borderRadius: 30,
    height: 48,
    opacity: 0.4,
    position: 'absolute',
    width: 48,
  },

  progressNumber: {
    color: colors.palette.white,
    fontSize: 30,
    fontWeight: '700',
    position: 'absolute',
    zIndex: 100,
  },

  spinnerContainer: {
    alignItems: 'center',
    borderRadius: seatAvatarRadius / 2,
    height: seatAvatarRadius,
    justifyContent: 'center',
    position: 'absolute',
    width: seatAvatarRadius,
  },

  progress: {
    height: 60,
    position: 'absolute',
    width: 60,
  },
  progressContainer: {
    position: 'absolute',
    right: 5,
    top: 70,
  },
  progressImage: {
    height: 120,
    left: -30,
    position: 'absolute',
    top: -30,
    width: 120,
  },
})
