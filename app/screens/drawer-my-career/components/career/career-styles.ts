import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
    paddingBottom: 24
  } as ViewStyle,

  StatusIcon: {
    height: 30,
    width: 30,
  } as ImageStyle,

  CardTitle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey92
  } as TextStyle,

  CardQuantity: {
    fontSize: 16,
    lineHeight: 19.2,
    fontFamily: fonts.semibold
  } as TextStyle,

  CardContentContainer: {
    width: 166,
    height: 56,
    flexDirection: 'row',
    borderRadius: 10,
    marginBottom: 12,
    padding: 10
  } as ViewStyle,

  CardTextContainer: {
    marginLeft: 5,
    width: 116
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  ScoreContainer: {
    marginVertical: 36,
    paddingLeft: 16
  } as ViewStyle,

  ScoreTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  ImageIcon: {
    width: 32,
    height: 40
  },

  ScoreTitle: {
    fontSize: 16,
    lineHeight: 19.2,
    fontFamily: fonts.semibold,
    marginLeft: 7
  },
  ScoreSubText: { fontSize: 16, lineHeight: 19.2, fontFamily: fonts.light },
  ClockContainer: { marginTop: 12, paddingLeft: 16 },
  ListItemContainer: {
    width: 270,
    height: 69,
    marginVertical: 10,
    borderRadius: 10,
    flexDirection: 'row'
  },
  RankContainer: {
    width: 55,
    backgroundColor: colors.palette.black27,
    padding: 10,
    height: 69,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  RankText: {
    fontSize: 34,
    lineHeight: 33.6,
    color: colors.palette.yellowFE,
    fontFamily: fonts.medium,
    top: 6
  },
  RankLabel: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.greyC8
  },
  NameContainer: {
    paddingHorizontal: 10,
    paddingVertical: 16
  },
  TournamentName: {
    fontSize: 12,
    lineHeight: 14.4,
    fontFamily: fonts.medium,
  },
  PrizeContainer: {
    flexDirection: 'row',
    marginTop: 6,
  },
  PrizeLabel: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey92
  },
  PrizeImage: {
    width: 20,
    height: 15,
    marginLeft: 10
  },
  Prize: {
    marginLeft: 2,
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 16.8
  },
  DateContainer: {
    width: 86,
    height: 16,
    backgroundColor: colors.palette.blue04,
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderBottomRightRadius: 10,
    borderTopLeftRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  Date: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.white
  },
  StatsContainer: {
    marginTop: 24
  }
})
