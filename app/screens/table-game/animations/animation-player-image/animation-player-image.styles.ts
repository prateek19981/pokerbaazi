import { ImageStyle, StyleSheet, TextStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const AVATAR_BASE_RADIUS = 60

const seatAvatarRadius = AVATAR_BASE_RADIUS * Device.tableScale
export const scaleAvatar = 40 * Device.tableScale / seatAvatarRadius

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: Device.tableHeight / 2 - seatAvatarRadius / 2,
    left: Device.tableWidth / 2 - seatAvatarRadius / 2,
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
    height: 48 * Device.tableScale,
    opacity: 0.7,
    width: 48 * Device.tableScale,
  },
  AvatarInner: {
    alignItems: 'center',
    backgroundColor: colors.palette.black1A,
    borderRadius: (48 / 2) * Device.tableScale,
    height: 48 * Device.tableScale,
    justifyContent: 'center',
    width: 48 * Device.tableScale,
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
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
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
    top: 48 * Device.tableScale - 15
  }
})
