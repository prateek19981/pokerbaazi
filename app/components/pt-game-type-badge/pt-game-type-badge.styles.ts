import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  AofTag: {
    width: 58,
    height: 18,
    overflow: 'hidden',
    elevation: 1000
  },

  ZoomBadge: {
    flexDirection: 'row',
    elevation: 1000,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 2,
    borderCurve: 'continuous',
    backgroundColor: colors.palette.green2D,
    alignItems: 'center',
    justifyContent: 'center'
  },

  OfcGameTypeBadge: {
    minWidth: 90,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11
  },

  GameTypeBadge: {
    minWidth: 60,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11
  },

  GameTypeBadgeSuperHoldem: {
    minWidth: 84
  },

  GameTypeBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    lineHeight: 14
  },

  GameTypeText: {
    fontSize: 9,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.42
  },

  GameTypeContainer: {
    // marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    // paddingHorizontal: 16,
    minWidth: 89,
    minHeight: 20,
    // paddingVertical: 2,
    borderRadius: 4
  },

  OfcRewardsStakeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase'
  },

  StakeContainer: {
    // minWidth: 60,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11,
    backgroundColor: colors.palette.green2D
  }

})
