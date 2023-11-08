import { StatusBar, StyleSheet, TextStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any) => StyleSheet.create({
  ProgressBackground: {
    height: 131,
    width: 277,
    flexDirection: 'row',
  },
  TimerContainer: {
    flexDirection: 'row',
    height: 20,
    paddingLeft: 5,
  },
  EndsIn: {
    fontSize: 12,
    color: colors.palette.white,
  },
  Timer: {
    fontSize: 12,
  },
  TitleContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    marginTop: -15
  },
  Title: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyD3D,
    marginTop: 8,
  },
  ProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingLeft: 15
  },
  Hands: {
    color: colors.palette.white,
    fontSize: 14,
    bottom: 2,
    fontFamily: fonts.medium
  },
  ProgressBar: {
    flex: 5,
    marginRight: 16
  },
  BottomContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.brown73C,
    height: 32,
    width: 260,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
    alignItems: 'center',
    paddingHorizontal: 5,
    marginBottom: 1,
    marginLeft: 5
  },
  TrophyIcon: {
    height: 24,
    width: 24,
    marginRight: 3
  },
  Money: {
    color: colors.palette.white,
    marginRight: 3,
    fontSize: 18,
    fontWeight: '700',
    textShadowColor: colors.palette.orange,
    textShadowOffset: { width: 4, height: 4 },
    letterSpacing: 0.096
  },
  MoneyType: {
    color: colors.palette.orange,
    fontSize: 16,
    fontFamily: fonts.bold,
  },
  CloseIcon: {
    position: 'absolute',
    right: 5,
    top: 18
  },
  NotchContainer: {
    width: 12,
    height: '100%',
  },
  EarnedMoneyContainer: {
    position: 'absolute',
    left: 45
  },
  EarnedMoneyBackground: {
    height: 88,
    width: 277,
    flexDirection: 'row',
    marginTop: Device.isAndroid ? 20 : 0
  },
  Button: {
    backgroundColor: colors.palette.black46,
    borderRadius: 5,
    borderWidth: 0.2,
    borderColor: colors.palette.gold3DA,
    height: 25,
    width: 88,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 45,
    marginRight: 10
  },
  ButtonText: {
    color: colors.palette.gold3DA,
    fontSize: 10,
    fontFamily: fonts.medium,
  },
  EarnedText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gold3DA,
  },
  TotalReward: {
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  EarnedMoneyCloseIcon: {
    top: 10
  },
  CongratulationsBackground: {
    height: 113,
    width: 277,
    alignItems: 'center',
    flexDirection: 'row',
  },
  RewardContainer: {
    flexDirection: 'column',
    marginRight: 10
  },
  RewardType: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginRight: 19
  },
  CreditTextContainer: {
    backgroundColor: colors.palette.blue34,
    borderBottomLeftRadius: 11,
    borderBottomRightRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    height: 24,
    width: 260,
    marginLeft: -7,
    marginBottom: 1
  },
  CreditText: {
    fontSize: 10,
    color: colors.palette.white,
  } as TextStyle,
  UpperCase: {
    textTransform: 'uppercase'
  },
  Shimmer: {
    height: 11,
    width: 108,
    borderRadius: 12,
    marginTop: 2,
  },
  ProgressContentContainer: {
    overflow: 'hidden',
  },
  CongratsContentContainer: {
    paddingHorizontal: 15,
    overflow: 'hidden',
  },
  MiddleContainer: {
    flexDirection: 'row',
    marginTop: Device.isAndroid ? 35 : 40,
    alignItems: 'center',
  },
  EarnedContentContainer: {
    flexDirection: 'row',
    paddingRight: 20,
    paddingLeft: 20,
  },
  CommonContainerStyle: {
    height: '100%',
    width: 264,
    paddingTop: 4,
    paddingRight: 4,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ModalContainerStyle: {
    backgroundColor: colors.transparent,
    width: 277,
    height: 131,
    alignItems: 'center',
    justifyContent: 'center'
  },
  CardPosition: {
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 5,
  },
  Modal: {
    zIndex: 19,
    marginLeft: 55,
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 5,
  },
})
