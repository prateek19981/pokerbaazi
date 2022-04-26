import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TOP_CONTAINER_HEIGHT = 80
const TOP_CONTAINER_EXTRA_MARGIN_TOP = !Device.isDebug ? 0 : 50
const TOP_CONTAINER_MARGIN_TOP = Device.insetTop ? Device.insetTop + 20 + TOP_CONTAINER_EXTRA_MARGIN_TOP : 40 + TOP_CONTAINER_EXTRA_MARGIN_TOP
const BOTTOM_CONTAINER_HEIGHT = 100
const BOTTOM_CONTAINER_MARGIN_BOTTOM = Device.insetBottom ? Device.insetBottom + 10 : 30
const MIDDLE_CONTAINER_MARGIN_TOP = 10
const MIDDLE_CONTAINER_HEIGHT = Device.screenHeight - TOP_CONTAINER_HEIGHT - TOP_CONTAINER_MARGIN_TOP - BOTTOM_CONTAINER_HEIGHT - BOTTOM_CONTAINER_MARGIN_BOTTOM - MIDDLE_CONTAINER_MARGIN_TOP

const CAROUSEL_IMAGE_ASPECT_RATIO = 280 / 370
const CAROUSEL_IMAGE_HEIGHT = MIDDLE_CONTAINER_HEIGHT * 0.8
const CAROUSEL_IMAGE_WIDTH = CAROUSEL_IMAGE_HEIGHT * CAROUSEL_IMAGE_ASPECT_RATIO

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'column',
  } as ViewStyle,

  ScreenHeader: {
    opacity: 0.9,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: colors.palette.black
  },

  BackgroundImageContainer: {
    width: '100%',
    height: '100%',
    flex: 1,
  } as ImageStyle,

  LoginTextPosition: {
    textAlign: 'right',
  } as ViewStyle,

  TopContainer: {
    marginTop: TOP_CONTAINER_MARGIN_TOP,
    height: TOP_CONTAINER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  LogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  PokerBaaziImage: {
    height: 63,
    width: 72,
  } as ImageStyle,

  PokerBaaziFreeImage: {
    height: 63,
    width: 225,
  } as ImageStyle,

  PokerBaaziText: {
    color: colors.palette.grey47,
    fontSize: 21,
    fontFamily: fonts.medium,
  } as TextStyle,

  IndiaKhelegaText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    // marginTop: 2,
  } as TextStyle,

  MiddleContainer: {
    alignContent: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    height: MIDDLE_CONTAINER_HEIGHT,
    width: '100%',
    alignItems: 'center',
    marginTop: MIDDLE_CONTAINER_MARGIN_TOP,
  } as ViewStyle,

  CarouselOuterContainer: {
    flexDirection: 'column',
  } as ViewStyle,

  Gradient: {
    height: 48,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  PlayerIcon: {
    resizeMode: 'contain',
    height: '75%',
    width: '100%',
    marginLeft: 0,
  } as ImageStyle,

  BottomContainer: {
    height: BOTTOM_CONTAINER_HEIGHT,
    marginBottom: BOTTOM_CONTAINER_MARGIN_BOTTOM,
  } as ViewStyle,

  ButtonStyle: {
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    padding: 15,
    marginHorizontal: 20,
    borderRadius: 5,
  } as TextStyle,

  RegisterText: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  ParentTextView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  } as ViewStyle,

  FriendText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black27,
    marginLeft: 20,
  } as TextStyle,

  UserText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black27,
    marginRight: 20,
  } as TextStyle,

  CodeText: {
    fontSize: 14,
    color: colors.palette.black27,
    marginLeft: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  LoginText: {
    fontSize: 14,
    color: colors.palette.black27,
    marginRight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  LoginContainer: {
    flex: 1,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  } as ViewStyle,

  LoginTextOne: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  LoginTextTwo: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  HitSlop: {
    top: 5,
    bottom: 5,
    right: 5,
    left: 5,
  },

  CarouselContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    borderRadius: 50,
  } as ViewStyle,

  CarouselImageContainer: {

  } as ViewStyle,

  CarouselImage: {
    resizeMode: 'contain',
    height: CAROUSEL_IMAGE_HEIGHT,
    width: CAROUSEL_IMAGE_WIDTH,
  } as ImageStyle,

  CarouselTextContainer: {

  } as ViewStyle,

  CarouselTextHeading: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 20,
    lineHeight: 22,
    marginTop: 6,
    fontFamily: fonts.medium,
  } as TextStyle,

  CarouselTextDetail: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 6,
    fontFamily: fonts.regular,
  } as TextStyle,

  PaginationContainer: {

  } as ViewStyle,

  PaginationDotActive: {
    width: 20,
    height: 6,
    borderRadius: 5,
    marginHorizontal: 1,
    backgroundColor: colors.palette.whiteFF
  } as ViewStyle,

  PaginationDotInactive: {
    width: 6,
    height: 6,
    borderRadius: 5,
    marginHorizontal: 1,
    backgroundColor: colors.palette.grey3E3,
  } as ViewStyle,
})
