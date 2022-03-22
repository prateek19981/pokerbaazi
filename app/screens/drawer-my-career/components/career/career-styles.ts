import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
    height: '100%',
    paddingBottom: 24
  } as ViewStyle,

  StatusIcon: {
    height: 32,
    width: 32,
  } as ImageStyle,

  CardTitle: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.grey92,
    fontFamily: fonts.regular,
  } as TextStyle,

  CardQuantity: {
    fontSize: 22,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    marginBottom: 2,
  } as TextStyle,

  CardContentContainer: {
    width: (Device.screenWidth - 48) / 2,
    height: 56,
    flexDirection: 'row',
    borderRadius: 10,
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingLeft: 9,
    paddingVertical: 10,
    alignItems: 'center',
  } as ViewStyle,

  CardTextContainer: {
    marginLeft: 5,
    width: 116
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
  } as ViewStyle,

  ScoreContainer: {
    marginVertical: 36,
    marginHorizontal: 16,
  } as ViewStyle,

  ScoreTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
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
  ClockContainer: { marginTop: 12, marginHorizontal: 16 },
  ListItemContainer: {
    flex: 1,
    // width: 280,
    height: 69,
    marginVertical: 10,
    // marginHorizontal: 16,
    borderRadius: 10,
    flexDirection: 'row',
    alignContent: 'center'
  },
  RankContainer: {
    width: 66,
    backgroundColor: colors.palette.black27,
    padding: 10,
    // height: 69,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  } as ViewStyle,

  RankTextSmall: {
    fontSize: 25,
  } as TextStyle,

  RankText: {
    fontSize: 34,
    lineHeight: 33.6,
    color: colors.palette.yellowFE,
    fontFamily: fonts.medium,
    top: 6
  } as TextStyle,

  RankLabel: {
    fontSize: 12,
    lineHeight: 14.4,
    color: colors.palette.greyC8,
    marginTop: 4,
  },
  NameContainer: {
    paddingHorizontal: 10,
    // paddingVertical: 16,
    alignContent: 'center',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  TournamentName: {
    fontSize: 14,
    lineHeight: 14.4,
    fontFamily: fonts.medium,
    width: 300,
  },
  PrizeContainer: {
    flexDirection: 'row',
    marginTop: 10,
    alignContent: 'center',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  PrizeLabel: {
    fontSize: 14,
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
    fontSize: 16,
    lineHeight: 19.2
  },
  PrizeTicket: {
    marginLeft: 3,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16.8,
  },
  DateContainer: {
    width: 100,
    height: 24,
    backgroundColor: colors.palette.blue04,
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderBottomRightRadius: 10,
    borderTopLeftRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  },
  Date: {
    fontSize: 12,
    lineHeight: 12,
    color: colors.palette.white
  },
  StatsContainer: {
    flex: 1,
    marginTop: 24
  },
  AbsoluteCenter: {
    top: Device.screenHeight / 6
  } as ViewStyle,
})
