import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { tableDimensions } from '../../adjuster'

export const AVATAR_BASE_RADIUS = 60
const seatAvatarRadius = AVATAR_BASE_RADIUS * tableDimensions.ratio

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: seatAvatarRadius / 2,
    left: -seatAvatarRadius / 2,
    backgroundColor: colors.palette.black,
    borderColor: colors.palette.grey70,
    borderRadius: 4 * tableDimensions.ratio,
    borderWidth: 2 * tableDimensions.ratio,
    height: 32 * tableDimensions.ratio,
    width: 64 * tableDimensions.ratio,
    opacity: 0.85,
  },
  BadgeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },

  BadgeMoney: {
    color: colors.palette.yellow8D,
    fontSize: 12 * tableDimensions.ratio,
    lineHeight: 14 * tableDimensions.ratio,
  },
  BadgeTitle: {
    color: colors.palette.white,
    fontSize: 10 * tableDimensions.ratio,
    lineHeight: 12 * tableDimensions.ratio,
  },
  BadgeWrapper: {
    alignItems: 'flex-start',
    backgroundColor: colors.transparent,
    bottom: 50 * tableDimensions.ratio,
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
    fontSize: 10 * tableDimensions.ratio,
  },
  LastTurnBudge: {
    position: 'absolute',
    backgroundColor: colors.palette.red45,
    borderRadius: 3 * tableDimensions.ratio,
    paddingHorizontal: 4 * tableDimensions.ratio,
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
