import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const CAROUSEL_CARD_WIDTH = Device.screenWidth - 44

export const styles = StyleSheet.create({
  CarouselCard: {
    top: 71,
    height: 297,
    width: CAROUSEL_CARD_WIDTH,
    alignSelf: 'center'
  } as ViewStyle,

  CarouselCardHideButton: {
    height: 257
  } as ViewStyle,

  CardBackground: {
    height: '100%',
    width: '100%'
  } as ImageStyle,

  LastCardBackground: {
    alignItems: 'center'
  } as ImageStyle,

  AvatarOuterRing: {
    height: 142,
    width: 142,
    borderRadius: 146,
    zIndex: 1,
    position: 'absolute',
    top: -71,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.palette.blueCF,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  GoatOuterRing: {
    borderColor: colors.palette.yellow72
  } as ViewStyle,

  AvatarInnerRing: {
    borderWidth: 1,
    borderColor: colors.palette.blueCF,
    height: 128,
    width: 128,
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  GoatInnerRing: {
    borderColor: colors.palette.yellow72
  } as ViewStyle,

  ProfilePicture: {
    height: 126,
    width: 126,
    borderRadius: 63
  } as ImageStyle,

  Content: {
    marginTop: 83
  } as ViewStyle,

  FullName: {
    fontSize: 14,
    color: colors.palette.blue1FF,
    textAlign: 'center',
    fontFamily: fonts.bold,
    textTransform: 'capitalize'
  } as TextStyle,

  GoatPlayerName: {
    color: colors.palette.yellow72
  } as TextStyle,

  Username: {
    color: colors.palette.blueBFF,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginTop: 7
  } as TextStyle,

  Divider: {
    height: 12,
    width: 80,
    marginVertical: 10,
    alignSelf: 'center'
  } as ImageStyle,

  AddressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Address: {
    marginLeft: 5,
    color: colors.palette.blueBFF,
    fontSize: 12
  } as TextStyle,

  AmountContainer: {
    height: 36,
    width: '100%',
    marginTop: 13,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ImageStyle,

  WinText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    lineHeight: 16
  } as TextStyle,

  GoatWinText: {
    color: colors.palette.yellow72
  } as TextStyle,

  Amount: {
    fontFamily: fonts.bold
  } as TextStyle,

  ButtonContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  Button: {
    borderRadius: 8,
    height: 40,
    backgroundColor: colors.transparent,
    width: CAROUSEL_CARD_WIDTH / 2 - 32
  } as ViewStyle,

  GoatButtonStyle: {
    width: CAROUSEL_CARD_WIDTH - 32,
    backgroundColor: colors.palette.yellow72
  } as ViewStyle,

  TableButton: {
    marginLeft: 22,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ViewAllEventButton: {
    backgroundColor: colors.palette.white,
    width: CAROUSEL_CARD_WIDTH - 32,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 16,
    position: 'absolute',
    borderRadius: 8
  } as ViewStyle,

  ViewAllEventButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.blue04
  } as TextStyle,

  TableButtonTitle: {
    color: colors.palette.blue04
  } as TextStyle,

  ButtonTitle: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  GoatButtonTitle: {
    color: colors.palette.black212
  } as ViewStyle,

  // pagination styling

  PaginationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ActiveDot: {
    width: 34,
    height: 20,
    borderRadius: 100,
    backgroundColor: colors.palette.white12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5
  } as ViewStyle,

  InactiveDot: {
    width: 34,
    height: 20,
    borderRadius: 100,
    backgroundColor: colors.palette.white12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5
  } as ViewStyle,

  NeighbourDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    backgroundColor: colors.palette.white12,
    marginHorizontal: 5
  } as ViewStyle,

  FarDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: colors.palette.white12,
    marginHorizontal: 5
  } as ViewStyle,

  ActiveText: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  ShareButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32
  } as ViewStyle,

  ShareButtonImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  ShareHitSlop: {
    top: 10,
    bottom: 10,
    right: 10,
    left: 10
  },

  LastItemAvatar: {
    height: 140,
    width: 252,
    position: 'absolute',
    top: -70,
    alignSelf: 'center'
  } as ViewStyle,

  LastItemAvatarImage: {
    height: '100%',
    width: '100%'
  } as ImageStyle,

  LastCardDataImage: { height: 132, width: 211 } as ImageStyle,
  Carousel: { marginTop: 15 } as ViewStyle,
  LastCardDataBackground: {
    height: 132 / 1.4347826087,
    width: 132,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  SummaryCount: {
    fontSize: 28,
    color: colors.palette.yellow72,
    fontFamily: fonts.semibold
  } as TextStyle,

  SummaryName: {
    fontSize: 14,
    color: colors.palette.yellow72,
    fontFamily: fonts.regular,
    marginTop: 5,
    textAlign: 'center'
  } as TextStyle,

  SummaryContainer: {
    marginHorizontal: 16,
    bottom: 16
  } as ViewStyle,

  SummaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  } as ViewStyle,

  SummaryBottom: {
    marginTop: 8
  } as ViewStyle,

  UserNameContainer: {
    height: 40,
    justifyContent: 'center'
  } as ViewStyle
})
