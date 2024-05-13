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
    borderRadius: 8,
    borderColor: colors.palette.greyD3D,
    borderWidth: 0.5
  },
  AmountDetailContainer: {
    marginVertical: 12,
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
    fontSize: 12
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
    lineHeight: 15,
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
    backgroundColor: colors.palette.green2D,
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
    fontSize: 10,
    color: colors.palette.black212,
    marginLeft: 2
  },

  GameTypeBadge: {
    minWidth: 90,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11,
    marginLeft: 8,
  },

  GameTypeBadgeText: {
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase'
  },
})
