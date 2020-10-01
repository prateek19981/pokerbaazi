import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

// export const AVATAR_BASE_RADIUS = 60
// const seatAvatarRadius = AVATAR_BASE_RADIUS * Device.tableScale
const containerHeight = 32 * Device.tableScale
const containerWidth = 64 * Device.tableScale

export const styles = StyleSheet.create({
  Touchable: {
    position: 'absolute',
    top: Device.tableHeight / 2,
    left: Device.tableWidth / 2 - containerWidth / 2,
    height: containerHeight,
    width: containerWidth,
    zIndex: 3.5,
    backgroundColor: colors.transparent,
  },

  Container: {
    position: 'absolute',
    top: Device.tableHeight / 2,
    left: Device.tableWidth / 2 - containerWidth / 2,
    backgroundColor: colors.palette.black1,
    height: containerHeight,
    width: containerWidth,
    borderRadius: 4 * Device.tableScale,
    opacity: 1,
  },
  BadgeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: colors.palette.grey70,
    borderWidth: 0.5 * Device.tableScale,
    zIndex: 3,
  },

  BadgeMoney: {
    color: colors.palette.yellow0B,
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
    paddingHorizontal: 4 * Device.tableScale,
    lineHeight: (10 * Device.tableScale) * 1.4,
  },
  BudgeCenter: {

  },
  BudgeBlack: {
    position: 'absolute',
    backgroundColor: colors.palette.black50,
    top: Device.tableHeight / 2 - (13 * Device.tableScale),
    left: Device.tableWidth / 2 - containerWidth / 2,
    width: containerWidth,
    alignItems: 'center',
    zIndex: 1.3,
  },
  BudgeBlackText: {
    color: colors.palette.white,
    fontFamily: 'FiraSans-Regular',
    fontSize: 8 * Device.tableScale,
    lineHeight: (8 * Device.tableScale) * 1.4,
  },
  LastTurnBudge: {
    position: 'absolute',
    backgroundColor: colors.palette.red45,
    borderRadius: 3 * Device.tableScale,
    paddingHorizontal: 0,
    top: Device.tableHeight / 2 - (16 * Device.tableScale),
    left: Device.tableWidth / 2 - containerWidth / 2,
    zIndex: 1.3,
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
  Check: {
    backgroundColor: colors.palette.green37,
  },
})
