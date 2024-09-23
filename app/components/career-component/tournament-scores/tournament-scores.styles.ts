import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  PrizeContainer: {
    flexDirection: 'row',
    marginTop: 10,
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },

  PrizeLabel: {
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.grey92,
    fontFamily: fonts.regular,
  },
  PrizeImage: {
    width: 20,
    height: 15,
    marginLeft: 10
  },
  Prize: {
    marginLeft: 4,
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.inverseBlackWhiteColor,
  },

  PrizeTicket: {
    marginLeft: 3,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16.8,
    color: colors.inverseBlackWhiteColor,
  },

  ListItemContainer: {
    flex: 1,
    height: 80,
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
    fontFamily: fonts.regular,
  },
  NameContainer: {
    paddingHorizontal: 10,
    // paddingVertical: 16,
    alignContent: 'center',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  TournamentName: {
    fontSize: 13,
    lineHeight: 14.4,
    fontFamily: fonts.regular,
    width: 300,
    color: colors.inverseBlackWhiteColor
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
    color: colors.palette.white,
    fontFamily: fonts.regular,
  },

})
