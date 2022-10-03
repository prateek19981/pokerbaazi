import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const MAIN_BANNER_WIDTH_ASPECT_RATIO = 375 / 150
const MAIN_BANNER_WIDTH = Device.screenWidth
const MAIN_BANNER_HEIGHT = MAIN_BANNER_WIDTH / MAIN_BANNER_WIDTH_ASPECT_RATIO

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  ScreenHeader: {
    backgroundColor: colors.palette.transparent,
    opacity: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  } as ViewStyle,

  SectionView: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15
  } as ViewStyle,

  DetailsText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    textDecorationLine: 'underline'
  } as TextStyle,

  SectionNameText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle,

  LeaderboardBadgeIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain'
  } as ImageStyle,

  MainBanner: {
    resizeMode: 'contain',
    height: MAIN_BANNER_HEIGHT,
    width: MAIN_BANNER_WIDTH,
  } as ImageStyle,

  LeaderboardBadge: {
    width: 100,
    height: 200,
  } as ImageStyle,

  HeaderView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 25,
    paddingRight: 36,
    backgroundColor: colors.palette.white,
    paddingVertical: 5,
  } as ViewStyle,

  HeaderTitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey9A
  } as TextStyle,

  ItemContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
  } as ViewStyle,

  SecondCardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 20,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
  } as ViewStyle,

  SecondCardWithBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 13.5,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
  } as ViewStyle,

  Rank: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.black54
  } as TextStyle,

  Button: {
    backgroundColor: colors.palette.greyC4,
    alignSelf: 'center',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginVertical: 15
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.greyED,
    fontSize: 14
  } as TextStyle,

  FlatListContentContainer: {
    flexGrow: 1,
    paddingBottom: 70
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  CashGameIcon: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
    marginRight: 6
  } as ImageStyle,

  CashGameView: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ListHeader: {
    height: 10
  } as ViewStyle,

  ActiveButton: {
    backgroundColor: colors.palette.green22
  },

  ActiveButtonText: {
    fontFamily: fonts.medium,
  },

  FilterButtonsView: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 16
  },

  Flex: {
    flex: 1
  }

})
