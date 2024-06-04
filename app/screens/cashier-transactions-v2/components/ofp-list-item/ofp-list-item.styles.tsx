import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  OfcRewardsStakeText: {
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase'
  },

  StakeContainer: {
    backgroundColor: colors.palette.green2D,
    position: 'absolute',
    left: 14,
    top: -10,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11
  },

  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden'
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: colors.palette.greyD0,
    marginRight: 3
  } as ViewStyle,

  OfcBlindsIcon: {
    width: 16,
    height: 16
  },

  OfcBlindsText: {
    fontSize: 12,
    color: colors.palette.black212,
    marginLeft: 4,
    letterSpacing: 0.06,
    textTransform: 'capitalize'
  },

  OfcDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 14,
    paddingTop: 16,
    marginHorizontal: 16
  }
})
