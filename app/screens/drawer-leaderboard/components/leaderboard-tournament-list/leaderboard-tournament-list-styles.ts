import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ActiveTextContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 10,
    width: 120,
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: 32,
    alignItems: 'center',
    backgroundColor: colors.palette.green0F,
  } as ViewStyle,
  EmptyContainer: {
    height: Device.screenHeight - Device.tabBarHeight
  },
  ActiveText: {
    fontSize: 14,
    color: colors.palette.white,
  } as TextStyle,

  ArrowWrapper: {
    justifyContent: 'center',
  } as ViewStyle,

  Arrow: {
    borderColor: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as ViewStyle,

  PB: {
    paddingBottom: 20,
  },

  CardImage: {
    width: 104,
    height: 96,
    marginLeft: 5,
  } as ImageStyle,

  ItemContainer: {
    paddingTop: 16,
    paddingHorizontal: 0,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: colors.cardViewBackgroundColor,
  },

  ItemSubContainer: {
    flexDirection: 'row'
  },

  ContentContainer: {
    height: 96,
    marginLeft: 16,
    justifyContent: 'space-between',
    width: Device.screenWidth - 168,
  },
  TournamentName: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black00,
  },
  CardSubText: {
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey777,
    marginBottom: 15,
  },
  PriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  SmallCupIcon: {
    height: 19,
    width: 19
  },
  PrizePoolText: {
    fontFamily: fonts.medium,
    fontSize: 20,
    marginLeft: 5,
    includeFontPadding: false,
    color: isDark ? colors.palette.white : colors.palette.black00,
  },
  FooterContainer: {
    flexDirection: 'row',
    height: 32,
    marginTop: 14,
    alignItems: 'center',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.greyF5,
  },
  CalendarIcon: {
    width: 12,
    height: 14,
    marginLeft: 16,
    marginRight: 10
  },
  Date: {
    fontSize: 11,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
  },
  LeaderboardContainer: {
    paddingBottom: 10
  }
})
