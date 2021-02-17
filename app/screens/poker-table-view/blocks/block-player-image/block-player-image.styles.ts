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
    height: seatAvatarRadius,
    width: seatAvatarRadius,
    zIndex: 1
  },

  AvatarContainer: {
    backgroundColor: colors.palette.black1A,
    borderRadius: seatAvatarRadius / 2,
    height: seatAvatarRadius,
    width: seatAvatarRadius,
    alignItems: 'center',
    justifyContent: 'center'
  },

  AvatarInner: {
    backgroundColor: colors.palette.black1A,
    borderRadius: (52 / 2) * Device.tableScale,
    height: 52 * Device.tableScale,
    width: 52 * Device.tableScale,
    opacity: 0.7,
  },

  UserStatusIcon: {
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

  SeatStatusContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  SeatStatus: {
    position: 'absolute',
    height: 35 * Device.tableScale,
    width: 35 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderRadius: 35 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
  },

  StatusContainer: {
    position: 'absolute',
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
    position: 'absolute',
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
