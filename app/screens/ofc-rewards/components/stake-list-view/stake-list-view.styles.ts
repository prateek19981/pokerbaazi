import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const OFP_REWARD_BANNER_WIDTH = Device.screenWidth - 32
const OFP_REWARD_BANNER_HEIGHT = 0.256 * OFP_REWARD_BANNER_WIDTH

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    height: '100%'
  } as ViewStyle,

  BannerContainer: {
    flex: 1,
    backgroundColor: colors.palette.yellowF7,
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16
  } as ViewStyle,

  SubBannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    paddingLeft: 4
  } as ViewStyle,

  Currency: {
    height: 64,
    width: 64,
    marginRight: 12
  } as ImageStyle,

  PineApple: {
    height: 108,
    width: 82,
    resizeMode: 'contain'
  } as ImageStyle,

  LeftArrow: {
    height: 16,
    width: 16
  } as ImageStyle,

  InfoIcon: {
    height: 12,
    width: 12
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black302,
    fontSize: 32,
    letterSpacing: 0.07,
    fontFamily: fonts.bold
  } as TextStyle,

  CoinBalanceContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  FlexStart: {
    justifyContent: 'flex-start'
  } as ViewStyle,

  CoinBalanceText: {
    color: colors.palette.black302,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  GamesEligibleContainer: {
    flexDirection: 'row',
    marginTop: 4,
    alignItems: 'center'
  } as ViewStyle,

  GamesEligibleText: {
    color: colors.palette.grey646,
    fontSize: 9,
    fontFamily: fonts.regular,
    lineHeight: 14,
    marginEnd: 4
  } as TextStyle,

  PineappleBackground: {
    width: 114,
    height: 114,
    borderRadius: 60,
    justifyContent: 'center',
    alignContent: 'center',
    marginBottom: 15
  } as ViewStyle,

  PineappleContainer: {
    height: 108,
    width: 82,
    position: 'absolute',
    right: 10
  } as ViewStyle,

  HeaderButtonTitle: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold,
    paddingVertical: 8,
    paddingHorizontal: 16
  } as TextStyle,

  HeaderButtonContainer: {
    width: 100,
    marginTop: 12,
    borderRadius: 8,
    backgroundColor: colors.palette.blue04,
    marginLeft: 6,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  PlayToText: {
    color: colors.palette.black212,
    fontSize: 20,
    letterSpacing: 0.03,
    fontFamily: fonts.bold,
    paddingLeft: 6
  } as TextStyle,

  SubNewContainer: {
    justifyContent: 'center',
    paddingRight: 30,
    flex: 1
  } as ViewStyle,

  FaqContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: 40
  } as ViewStyle,

  ScrollViewContainer: {
    flexGrow: 1
  } as ViewStyle,

  OfpRewardBlockImage: {
    width: OFP_REWARD_BANNER_WIDTH,
    height: OFP_REWARD_BANNER_HEIGHT,
    marginVertical: 6,
    marginHorizontal: 4
  } as ImageStyle,

  BannerTopContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  TimerContainer: {
    zIndex: -1,
    position: 'relative',
    top: -12
  } as ViewStyle
})
