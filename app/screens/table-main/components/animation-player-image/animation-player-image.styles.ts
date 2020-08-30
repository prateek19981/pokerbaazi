import { ImageStyle, StyleSheet, TextStyle } from 'react-native'
import { colors } from '@theme'
import { tableDimensions } from '../../adjuster'

export const AVATAR_BASE_RADIUS = 60

const seatAvatarRadius = AVATAR_BASE_RADIUS * tableDimensions.ratio
export const scaleAvatar = 40 * tableDimensions.ratio / seatAvatarRadius

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: -seatAvatarRadius / 2,
    left: -seatAvatarRadius / 2,
  },
  AvatarContainer: {
    alignItems: 'center',
    backgroundColor: colors.palette.black1A,
    borderRadius: seatAvatarRadius / 2,
    height: seatAvatarRadius,
    justifyContent: 'center',
    width: seatAvatarRadius,
    zIndex: 100,
  },
  AvatarImage: {
    height: 48 * tableDimensions.ratio,
    opacity: 0.7,
    width: 48 * tableDimensions.ratio,
  },
  AvatarInner: {
    alignItems: 'center',
    backgroundColor: colors.palette.black1A,
    borderRadius: (48 / 2) * tableDimensions.ratio,
    height: 48 * tableDimensions.ratio,
    justifyContent: 'center',
    width: 48 * tableDimensions.ratio,
  },

  UserSitOut: {
    margin: 2,
  } as ImageStyle,

  Caption: {
    fontFamily: 'FiraSans-Regular',
    fontSize: 7,
    color: colors.palette.white,
  } as TextStyle,

  SunFlare: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  },
  Cross: {
    height: 40 * tableDimensions.ratio,
    width: 40 * tableDimensions.ratio,
  },
  CrossContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center'
  },
  StatusContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center'
  },
  StatusWaitForBB: {
    position: 'absolute',
    top: 48 * tableDimensions.ratio - 15
  }
})
