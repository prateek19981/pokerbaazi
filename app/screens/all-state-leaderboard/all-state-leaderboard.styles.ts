import { HEADER_HEIGHT } from '@components'
import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { TextStyle, ViewStyle } from 'react-native'

const bannerHeight = (260 / 360) * Device.screenWidth
const carouselHeight = Math.min(bannerHeight, 194 + HEADER_HEIGHT)

export const makeStyles = createStyleSheet((colors) => ({
  HeaderContainer: {
    justifyContent: 'space-between',
    height: carouselHeight,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black00
  },
  HeaderTitle: {
    color: colors.palette.gold8E,
    fontSize: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  },
  HeaderLineContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderColor: colors.palette.yellowFFD59,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5
  },
  HeaderText: {
    color: colors.palette.gold8E,
    fontSize: 12,
    marginVertical: 6
  },

  IconQuestion: {
    marginLeft: 4
  },

  FlightIcon: {
    width: 18,
    height: 23,
    marginRight: 7
  },

  NoDataIcon: {
    marginBottom: 16,
    width: 150,
    height: 135
  },

  ListHeader: {
    marginTop: 16,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingRight: 16,
    paddingTop: 8,
    paddingBottom: 11,
    borderRadius: 8
  },

  ListHeaderText: {
    color: colors.palette.greyD3D,
    fontSize: 12
  },
  RowJustifyBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1
  },
  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  InfoIcon: {
    marginLeft: 4
  },
  RankContainer: {
    width: 50,
    paddingLeft: 14
  },
  RankContainerHeader: {
    paddingLeft: 8
  },
  HeaderContainerStyle: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,
  HeaderImageStyle: {
    width: Device.screenWidth,
    height: carouselHeight,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8
  },
  ListItemContainer: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.gold4A,
    paddingRight: 16,
    paddingVertical: 13
  },
  Title: {
    color: colors.palette.white,
    fontFamily: fonts.bold
  },
  TotalScore: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12,
    marginRight: 6
  },
  StateText: {
    color: colors.palette.greyD3D,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.bold
  },
  ListRankContainer: {
    width: 56,
    paddingLeft: 24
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
  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  MedalIcon: {
    width: 16,
    height: 18,
    marginRight: 2,
    marginLeft: 4
  },
  TrophyIconView: {
    marginRight: 18,
    flex: 1,
    flexDirection: 'row'
  },
  TrophyIcon: {
    width: 20,
    height: 17,
    marginRight: 2,
    marginLeft: 7
  },
  SearchContainer: {
    padding: 8
  },
  EmptyViewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Device.horizontalScale(40),
    paddingHorizontal: 16
  },
  EmptyViewHeading: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  EmptyViewSubHeading: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginTop: 4
  },
  EmptyViewInfo: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16
  },
  EmptyViewInfoContainer: {
    borderRadius: 62,
    borderWidth: 1,
    borderColor: colors.palette.white12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    paddingVertical: 8,
    paddingHorizontal: Device.screenWidth * 0.1
  }
}))
