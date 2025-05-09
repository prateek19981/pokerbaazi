import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  PoyLeaderboardRankContainer: {
    borderRadius: 8,
    marginRight: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.white008,
    minWidth: 130
  },

  NoRankContentContainer: {
    marginHorizontal: 8
  },

  ArrowContainer: {
    marginHorizontal: 8
  },

  POYRankContainer: {
    marginHorizontal: 8
  },

  HeaderText: {
    marginLeft: 8,
    width: 78,
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.greyE9E
  },

  BottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 7
  },

  ScoresContainer: {
    backgroundColor: colors.palette.black040,
    height: 36,
    flexDirection: 'row',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8
  },

  ScoreBox: {
    alignItems: 'center',
    alignSelf: 'center'
  },

  LabelTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  LabelText: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    textAlign: 'center'
  },

  ValueText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.bold,
    alignSelf: 'flex-start'
  },

  Divider: {
    width: 1,
    height: 20,
    backgroundColor: colors.palette.whiteT08
  },

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 9
  },

  ViewDetail: {
    fontSize: 10,
    color: colors.palette.white,
    fontWeight: '300'
  },

  NoRankContainer: {
    backgroundColor: colors.palette.black040,
    borderRadius: 4,
    height: 36,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row'
  },

  NoRankPOYImage: {
    height: 8,
    width: 50,
    marginVertical: 8,
    marginLeft: 0.5
  },

  RankedPOYImage: {
    height: 8,
    width: 45,
    marginLeft: 0.5
  },

  NoRankDesc: {
    color: colors.palette.yellowF7,
    fontSize: 8,
    fontFamily: fonts.regular,
    marginTop: 6,
    width: 114
  },

  ArrowIcon: {
    height: 12,
    width: 12
  },

  POYText: {
    height: '100%',
    width: '100%'
  }
}))
