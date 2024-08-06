import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  RewardsHiContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  NoBottomPaddingFooter:{
    marginBottom:0
  } as ViewStyle,

  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4,
  } as TextStyle,  

  ShimmerValuePlaceholder: {
    marginLeft: 20,
    height: 16,
    width: 30,
    marginVertical: 8,
    borderRadius: 100,
    borderCurve: 'continuous',
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ScrollContainer: {
    flex: 1
  } as ViewStyle,

  ScrollContentContainer: {
    paddingBottom: 40,
  } as ViewStyle,

  ScreenTitleContainer: {
    paddingTop: 24,
  } as ViewStyle,

  ScreenTitle: {
    fontSize: 20,
    marginHorizontal: 16,
    fontFamily: fonts.bold,
    // lineHeight: 24,
    color: colors.palette.blue67,
  } as TextStyle,

  RewardBanner: {
    width: Device.windowWidth - 32,
    marginLeft: 16,
    backgroundColor: colors.palette.blue67,
    borderRadius: 12,
    height: Device.windowWidth * 0.24,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  RewardTextContainer: {
    marginLeft: 16,
  } as ViewStyle,

  GetUptoText: {
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.yellowF7,
    fontFamily: fonts.semibold,
  } as TextStyle,

  FriendsPlayText: {
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    letterSpacing: 1
  } as TextStyle,

  RewardsAmountText: {
    fontSize: 20,
    lineHeight: 30,
    color: colors.palette.yellowF7,
    fontFamily: fonts.bold,
  } as TextStyle,

  RewardsBannerText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
  } as TextStyle,

  RewardsAmountImage: {
    height: Device.windowWidth * 0.24,
    width: Device.windowWidth * 0.289,
  } as ImageStyle,

  RewardsBannerBottomBar: {
    zIndex: -1,
    width: Device.windowWidth - 32,
    marginLeft: 16,
    backgroundColor: colors.palette.yellow25108,
    alignItems: 'center',
    paddingTop: 22,
    paddingBottom: 8,
    top: -16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  } as ViewStyle,

  RewardsBannerBottomBarText: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.black212,
    fontFamily: fonts.regular,
  } as TextStyle,

  RewardsBannerBottomBarAmount: {
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.redF27,
    fontFamily: fonts.bold,
  } as TextStyle,

  SlabsContainer: {
    width: Device.windowWidth,
    borderRadius: 24,
    backgroundColor: colors.palette.blueF4,
    marginTop: 24,
    paddingBottom: 24,
  } as ViewStyle,

  SlabsTitleImageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  } as ViewStyle,

  SlabsTitleContainer: {
    paddingTop: 16,
  } as ViewStyle,

  SlabsTitle: {
    fontSize: 20,
    fontFamily: fonts.bold,
    // lineHeight: 24,
    color: colors.palette.blue67,
    marginHorizontal: 24,
  } as TextStyle,

  SlabsSubTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 18,
    color: colors.palette.black212,
    marginHorizontal: 24,
    marginTop: 4,
    width: Device.windowWidth * 0.52,
  } as TextStyle,

  SlabsTitleBanner: {
    height: Device.windowWidth * 0.18,
    width: Device.windowWidth * 0.23,
    marginRight: 16,
  } as ImageStyle,

  FAQTitle: {
    alignSelf: 'flex-start',
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    marginLeft: 16,
    marginTop: 24,
  } as TextStyle,

  InfoIcon: { marginLeft: 8, marginTop: 4 } as ImageStyle,

})
