import { fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors) => StyleSheet.create({
  BannerContainer: {
    marginTop: 12,
  } as ViewStyle,

  PaginationDots: {
    position: 'absolute',
    bottom: 4,
    right: 0,
    left: 0
  } as ViewStyle,

  ItemContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    marginHorizontal: 17,
    marginVertical: 17
  },

  HeaderContainer: {
    marginHorizontal: 16,
    marginTop: 35,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },

  MoneyIcon: {
    width: 56,
    height: 56
  },

  CoinsIcon: {
    width: 16,
    height: 16
  },

  HeadingTextContainer: {
    marginLeft: 8
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  HeadingText: {
    color: colors.palette.black00,
    fontFamily: fonts.medium,
    fontSize: 16
  },

  HeadingBoldText: {
    color: colors.palette.black00,
    fontFamily: fonts.semibold,
    fontSize: 16
  },

  SubHeadingText: {
    color: colors.palette.gre7A7,
    fontSize: 10,
    marginTop: 3
  },

  ProgressBarContainer: {
    backgroundColor: colors.palette.orangeE3,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },

  ExpiringTimeBg: {
    position: 'absolute',
    top: 0,
    right: -5,
    paddingHorizontal: 8,
    paddingTop: 3,
    paddingBottom: 7,
  },

  ExpiringText: {
    color: colors.palette.grey373,
    fontSize: 10
  },

  ExpiringTime: {
    color: colors.palette.redD5,
    fontFamily: fonts.semibold
  },

  OfcRewardsStakeText: {
    fontSize: 10,
    fontFamily: fonts.semibold,
    textTransform: 'uppercase'
  },

  StakeContainer: {
    paddingVertical: 4,
    borderRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64,
    position: 'absolute',
    top: 0,
    left: -1,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4
  },
})
