import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  OfcRewardsStakeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase',
    paddingHorizontal: 11,
    paddingVertical: 2,
  },

  StakeContainer: {
    backgroundColor: colors.palette.green2D,
    borderRadius: 2,
    marginVertical: 12,
    marginHorizontal: 16,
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
    justifyContent: 'space-between'
  },
  blindsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 16,

  }
})
