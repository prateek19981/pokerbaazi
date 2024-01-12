import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  },
  CarouselContainer: {
    paddingLeft: 17,
    paddingRight: 13,
    marginTop: Device.verticalScale(15),
  } as ViewStyle,
  FilterWrapper: {
    paddingLeft: 16,
    marginTop: Device.verticalScale(10),
  } as ViewStyle,
  FilterItem: {
    minHeight: 44,
    minWidth: 60,
    padding: 0,
  },
  ActiveLeaderboardContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
  } as ViewStyle,
  Title: {
    color: colors.palette.blue67,
    fontSize: 16 * Device.tableScale,
    fontFamily: fonts.semibold,
  } as TextStyle,
  PaddingBottom16: {
    paddingBottom: 16
  } as ViewStyle,
  UpcomingLeaderboardContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
    backgroundColor: colors.palette.white,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.palette.greyE9E,
  } as ViewStyle,
  RecentlyPlayedLeaderboardContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  } as ViewStyle,
  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16
  } as ViewStyle,
  ViewAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  ArrowView: {
    height: 16,
    width: 16,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.blue04,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 1,
    marginLeft: 6,
  } as ViewStyle,
  ViewAllText: {
    color: colors.palette.blue04,
    fontSize: 14,
  } as TextStyle,
  Arrow: {
    fontSize: 15,
    color: colors.palette.blue04,
  } as TextStyle,
  HorizontalScrollView: {
    marginHorizontal: -16,
  } as ViewStyle,

  HorizontalScrollContainer: {
    paddingVertical: 22,
    paddingLeft: 16,
  } as ViewStyle
})
