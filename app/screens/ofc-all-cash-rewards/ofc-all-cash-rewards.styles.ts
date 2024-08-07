import { fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  ScreenContainer: {
    flex: 1
  },

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    top: (Device.isIOS ? 44 : 50) + Device.statusBarHeight,
    zIndex: 13,
    elevation: 5,
  } as ViewStyle,

  ListContainer: {
    paddingVertical: 4,
    paddingBottom: 50
  },
  OfcRewardItem: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 16,
    borderColor: colors.palette.greyD3D,
    borderWidth: 0.5
  },
  AmountDetailContainer: {
    marginTop: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  AmountText: {
    color: colors.palette.black212,
    fontFamily: fonts.bold,
    marginLeft: 4
  },
  AmountSubText: {
    color: colors.palette.grey909,
    fontSize: 10
  },
  DateTime: {
    color: colors.palette.gre7A7,
    fontSize: 10
  },
  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
    marginHorizontal: 16
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: colors.palette.greyD0,
    marginRight: 3
  } as ViewStyle,

  OfcRewardsStakeText: {
    fontSize: 10,
    fontFamily: fonts.semibold,
    textTransform: 'uppercase'
  },

  StakeContainer: {
    // paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  BlindsIcon: {
    width: 16,
    height: 16
  },

  ItemDetailsContainer: {
    marginTop: 16,
    marginBottom: 12,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  BlindsText: {
    fontSize: 12,
    color: colors.palette.black212,
    marginLeft: 4
  },

  EmptyViewContainer: {
    marginHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: '84%',
  } as ViewStyle,

  NoDataDetails: {
    alignItems: 'center',

  },

  NoTransactionsHeading: {
    marginTop: 4,
    color: colors.palette.black80,
    fontSize: 20,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  },

  NoTransactionsSubHeading: {
    marginTop: 2,
    color: colors.palette.grey909,
    fontSize: 16,
    textAlign: 'center'
  },
  GameCtaButton: {
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    paddingVertical: 12,
    width: '100%',
    position: 'absolute',
    bottom: 0,
    alignItems: 'center'
  },

  GameCtaText: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    lineHeight: 24
  },
  TimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 4,
  }
})
