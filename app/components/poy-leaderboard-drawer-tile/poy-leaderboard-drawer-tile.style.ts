import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  PoyLeaderboardRankContainer: {
    borderRadius: 8
  },

  PoyLeaderboardContainer: {
    borderWidth: 0.5,
    borderColor: colors.palette.grey08,
    paddingHorizontal: 12,
    borderRadius: 8,
    paddingVertical: 8
  },

  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  HeaderText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  BottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.palette.white004,
    borderRadius: 118,
    marginTop: 8
  } as ViewStyle,

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  RankContainer: {
    justifyContent: 'center',
    overflow: 'hidden',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8
  },

  RankChangeValue: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  } as TextStyle,

  RankText: {
    textAlign: 'center',
    fontSize: 10,
    marginTop: 2,
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium
  } as TextStyle,

  PointsText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyD3D
  } as TextStyle,

  PointsValue: {
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  },

  ArrowIconSmall: {
    width: 12,
    height: 12
  },

  Circle: {
    backgroundColor: colors.palette.white004,
    borderRadius: 8,
    padding: 4,
    marginLeft: 4
  },

  RankBottomContainer: {
    paddingLeft: 8,
    paddingRight: 4
  },

  NoRankContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row'
  },

  NoRankImage: {
    height: 46,
    width: 48
  },

  NoRankDesc: {
    fontFamily: fonts.medium,
    color: colors.palette.yellowF7,
    textAlign: 'center',
    fontSize: 10,
    marginVertical: 8
  } as TextStyle,

  BackCircle: {
    backgroundColor: colors.palette.white004,
    borderRadius: 8,
    padding: 5,
    marginLeft: 4
  },

  TransparentBackground: {
    borderColor: colors.palette.grey08,
    borderWidth: 1
  }
}))
