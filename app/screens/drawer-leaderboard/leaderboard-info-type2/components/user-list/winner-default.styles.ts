import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
    backgroundColor: colors.palette.greyC37
  } as ViewStyle,

  rowDirection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  infoSection: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  myInfoPadding: {
    paddingVertical: 15,
  } as ViewStyle,

  WinningContainer: {
    flex: 1.2
  },
  InfoDivider: {
    padding: 1,
    backgroundColor: colors.palette.grey466
  },
  TimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.regular,
  },
  CountDownTimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.bold,
  },
  TitleText: {
    fontSize: 16,
    color: colors.text,
    fontFamily: fonts.medium,
    paddingVertical: 2,
    marginBottom: 10,
  },
  Description: {
    fontSize: 11,
    marginLeft: 2,
    color: colors.palette.greyC2,
    fontFamily: fonts.regular,
  },
  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 15,
  },
  PrizeText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.greyBDB,
    paddingVertical: 2,
    paddingHorizontal: 5,
  } as TextStyle,

  PrizeTextDivider: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.grey466
  } as TextStyle,

  PrizeMoney: {
    fontFamily: fonts.bold,
    fontSize: 18,
    paddingVertical: 2,
  } as TextStyle,

  TimeContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: colors.palette.redA80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    padding: 3,
  } as ViewStyle,

  Divider: {
    height: 1,
    width: '100%',
    backgroundColor: colors.palette.black26,
  },
  activeBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    padding: 2,
    paddingRight: 10,
  },
  TableLeaderboardButton: {
    position: 'absolute',
    top: 25,
    right: 5
  },
  LottieImage: {
    height: 100,
    width: 100
  }
})
