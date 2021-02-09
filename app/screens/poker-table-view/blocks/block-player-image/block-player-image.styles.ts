import { ImageStyle, StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const AVATAR_BASE_RADIUS = 62

const seatAvatarRadius = AVATAR_BASE_RADIUS * Device.tableScale
export const scaleAvatar = 40 * Device.tableScale / seatAvatarRadius

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: Device.tableHeight / 2 - seatAvatarRadius / 2,
    left: Device.tableWidth / 2 - seatAvatarRadius / 2,
  },
  Touchable: {
    height: 52 * Device.tableScale,
    width: 52 * Device.tableScale,
    zIndex: 3,
  },
  AvatarContainer: {
    backgroundColor: colors.palette.black1A,
    // borderRadius: seatAvatarRadius / 2,
    height: seatAvatarRadius,
    width: seatAvatarRadius,
    zIndex: 1,
  },
  AvatarImage: {
    height: 52 * Device.tableScale,
    opacity: 0.7,
    width: 52 * Device.tableScale,
  },
  AvatarInner: {
    zIndex: 1.1,
    alignItems: 'center',
    backgroundColor: colors.palette.black1A,
    borderRadius: (50 / 2) * Device.tableScale,
    height: 52 * Device.tableScale,
    justifyContent: 'center',
    width: 52 * Device.tableScale,
    position: 'absolute',
    top: Device.tableHeight / 2 - ((52 / 2) * Device.tableScale),
    left: Device.tableWidth / 2 - ((52 / 2) * Device.tableScale),
  },

  UserSitOut: {
    margin: 2,
  } as ImageStyle,

  Caption: {
    fontFamily: fonts.regular,
    fontSize: 7,
    color: colors.palette.white,
  } as TextStyle,

  SunFlare: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  },

  Cross: {
    position: 'absolute',
    height: 35 * Device.tableScale,
    width: 35 * Device.tableScale,
    top: Device.tableHeight / 2 - (35 / 2) * Device.tableScale,
    left: Device.tableWidth / 2 - (35 / 2) * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderRadius: 35 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
  },

  CrossContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center'
  },
  StatusContainer: {
    top: Device.tableHeight / 2 - ((35 / 2) * Device.tableScale),
    left: Device.tableWidth / 2 - ((35 / 2) * Device.tableScale),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1.2
  },
  Status: {
    zIndex: 1.2,
    position: 'absolute',
    top: Device.tableHeight / 2 - (-10 * Device.tableScale),
    left: Device.tableWidth / 2 - ((35 / 2) * Device.tableScale),
  },
  Blackout: {
    zIndex: 1.2,
    backgroundColor: colors.palette.black50,
  },
  EmptyText: {
    fontSize: 9,
    textAlign: 'center',
    color: colors.palette.whiteFF
  },
  BackgroundImageContainer: {
    borderRadius: seatAvatarRadius / 2,
    overflow: 'hidden',
    height: seatAvatarRadius,
    width: seatAvatarRadius,
    justifyContent: 'center',
    alignItems: 'center'
  },
})
