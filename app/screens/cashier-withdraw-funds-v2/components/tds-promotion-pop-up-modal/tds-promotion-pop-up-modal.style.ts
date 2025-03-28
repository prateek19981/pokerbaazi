import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

const BgWidth = Device.screenWidth
const BgHeight = (BgWidth * 271) / 360
const HeaderTopMargin = (BgHeight * 60) / 188
const BannerWidth = Device.screenWidth - 120
const BannerHeight = BannerWidth * (130 / 260)

export const makeStyles = createStyleSheet((colors) => ({
  SwipeModalStyle: {
    justifyContent: 'flex-end'
  } as ViewStyle,
  MainContainer: {
    height: Device.screenHeight,
    backgroundColor: colors.palette.white,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ImageStyle,
  TopContainer: {
    justifyContent: 'flex-start',
    zIndex: 3
  } as ViewStyle,
  HeaderContainer: {
    alignItems: 'center',
    marginTop: HeaderTopMargin,
    paddingBottom: 64
  } as ViewStyle,
  CenterContainer: {
    // width: '100%',
    // flexGrow: 1,
    justifyContent: 'center'
  } as ViewStyle,
  InfoIcon: {
    width: 32,
    height: 32,
    marginRight: 16
  } as ImageStyle,
  InfoContainer: {
    marginTop: 32,
    marginHorizontal: 8,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderRadius: 14,
    // marginHorizontal: 16,
    shadowColor: colors.palette.black025,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 4,
    marginBottom: 120
  } as ViewStyle,
  InfoItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,
  TdsIcon: {
    width: 120,
    height: 94
  } as ImageStyle,
  TdsLogo: {
    width: BannerWidth,
    height: BannerHeight
  },
  LogoContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,
  TdsText: {
    fontSize: 52,
    lineHeight: 65,
    fontFamily: fonts.bold
  } as TextStyle,
  CarnivalText: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.medium,
    letterSpacing: 0.8
  } as TextStyle,
  HeaderSecondaryText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.medium,
    letterSpacing: 1.92,
    color: colors.palette.white,
    opacity: 0.69,
    marginTop: 8
  } as TextStyle,
  CenterTextPrimary: {
    fontSize: 20,
    lineHeight: 26,
    fontFamily: fonts.semibold,
    letterSpacing: 0.64,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,
  CenterTextSecondary: {
    fontSize: 20,
    lineHeight: 32,
    fontFamily: fonts.bold,
    letterSpacing: 0.8,
    color: colors.palette.grey373,
    textAlign: 'center'
  } as TextStyle,

  InfoText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 21,
    fontFamily: fonts.medium,
    color: colors.palette.grey373
  },
  BottomContainer: {
    backgroundColor: colors.palette.white,
    width: '100%',
    alignItems: 'center',
    paddingBottom: 34,
    paddingHorizontal: 16,
    zIndex: 4,
    position: 'absolute',
    bottom: 0
  } as ViewStyle,
  ButtonContainerStyle: {
    width: '100%',
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    marginBottom: 8
  },
  ButtonText: {
    paddingVertical: 12,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.white,
    fontFamily: fonts.medium
  },
  TncText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 18,
    color: colors.palette.gre7A7
  },
  Seperator: {
    height: 0.8,
    width: '100%',
    marginVertical: 24
  } as ViewStyle,
  ScrollView: {
    flexGrow: 1,
    width: Device.screenWidth - 32
  }
}))
