import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const AVATAR_BASE_RADIUS = 60
const seatAvatarRadius = AVATAR_BASE_RADIUS * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: Device.tableHeight / 2 - seatAvatarRadius / 2,
    left: Device.tableWidth / 2 - seatAvatarRadius / 2,
    backgroundColor: colors.palette.black,
    borderColor: colors.palette.grey70,
    borderRadius: 4 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    height: 32 * Device.tableScale,
    width: 64 * Device.tableScale,
    opacity: 0.85,
  },
  BadgeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },

  BadgeMoney: {
    color: colors.palette.yellow8D,
    fontSize: 12 * Device.tableScale,
    lineHeight: 14 * Device.tableScale,
  },
  BadgeTitle: {
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale,
    lineHeight: 12 * Device.tableScale,
  },
  BadgeWrapper: {
    alignItems: 'flex-start',
    backgroundColor: colors.transparent,
    bottom: 50 * Device.tableScale,
    height: 60,
    justifyContent: 'flex-end',
    left: -5,
    position: 'absolute',
    width: 60,
    zIndex: 300,
  },
  LastTurnBadgeText: {
    color: colors.palette.white,
    fontFamily: 'FiraSans-Regular',
    fontSize: 10 * Device.tableScale,
  },
  LastTurnBudge: {
    position: 'absolute',
    backgroundColor: colors.palette.red45,
    borderRadius: 3 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale,
  },
  Divider: {
    height: 2,
    width: '80%'
  },
  Allin: {
    backgroundColor: colors.palette.redAE,
  },
  Raise: {
    backgroundColor: colors.palette.orange20,
  },
  Fold: {
    backgroundColor: colors.palette.orange20,
  },
  Call: {
    backgroundColor: colors.palette.green37,
  },
})
