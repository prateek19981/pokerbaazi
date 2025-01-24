import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  BoxContainer: {
    position: 'relative',
    marginVertical: 8,
    marginHorizontal: 16
  },
  BoxContainerPadding: {
    paddingBottom: 34
  },
  Container: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyD3D,
    backgroundColor: colors.palette.black00,
    paddingRight: 16,
    paddingVertical: 13
  },
  normalCardStyle: {
    borderColor: colors.palette.gold4A
  },
  CardBottomBox: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 10,
    paddingTop: 8,
    paddingBottom: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    borderColor: colors.palette.gold4A,
    backgroundColor: colors.palette.black00
  },
  CardBottomText: {
    fontSize: 10,
    color: colors.palette.gold8E
  },
  Title: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.bold
  },
  TotalScore: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginRight: 6
  },
  PositionRank: {
    position: 'relative',
    top: 12
  },
  StateText: {
    color: colors.palette.greyD3D,
    fontSize: 10,
    textDecorationLine: 'underline'
  },
  RankContainer: {
    width: 56,
    paddingLeft: 24
  },
  RankContainerCenter: {
    marginTop: -16
  },
  Rank: {
    color: colors.palette.gold8F,
    fontSize: 16,
    fontFamily: fonts.bold
  },
  IndividualScoreText: {
    color: colors.palette.greyD3D,
    fontSize: 10,
    fontFamily: fonts.medium
  },
  FirstRow: {
    flexDirection: 'row',
    paddingLeft: 56
  },
  SecondRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center'
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  RowJustifyBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1
  },
  PlaneBadge: {
    width: 29,
    height: 36,
    position: 'absolute',
    top: -4,
    left: 18
  },
  MedalIconMarginNone: {
    marginLeft: 0
  },
  MedalIcon: {
    width: 16,
    height: 18,
    marginRight: 2,
    marginLeft: 4
  },
  PositionTop: {
    position: 'relative',
    top: -12
  }
}))
