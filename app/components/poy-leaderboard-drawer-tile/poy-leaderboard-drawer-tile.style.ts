import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  PoyLeaderboardRankContainer: {
    backgroundColor: colors.palette.balck723,
    margin: 16,
    borderRadius: 8
  },
  PoyLeaderboardContainer: {
    borderWidth: 0.5,
    borderColor: colors.palette.grey08,
    backgroundColor: colors.palette.black151,
    padding: 12,
    borderRadius: 8
  },
  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  HeaderText: {
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.white
  },
  BottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: colors.palette.white004,
    borderRadius: 118,
    marginTop: 12
  },
  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  RankContainer: {
    justifyContent: 'center',
    overflow: 'hidden',
    alignItems: 'center',
    padding: 2,
    minWidth: 48
  },
  RankChangeValue: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  },
  RankText: {
    textAlign: 'center',
    fontSize: 10,
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium
  },
  PointsText: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.palette.greyD3D,
    padding: 4
  },
  PointsValue: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.palette.white,
    fontFamily: fonts.medium
  },
  ViewDetail: {
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.white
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
    color: colors.palette.yellowF7,
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 16,
    padding: 4
  },
  BackCircle: {
    backgroundColor: colors.palette.white004,
    borderRadius: 8,
    padding: 5,
    marginLeft: 4
  },
  TransparentBackground: {
    backgroundColor: colors.palette.transparent,
    borderColor: colors.palette.grey08,
    borderWidth: 0.5
  }
}))
