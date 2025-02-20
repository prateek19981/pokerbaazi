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
    width: '100%',
    alignItems: 'center'
  } as ImageStyle,

  StatsCardBackground: {
    height: '100%',
    width: '100%'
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
    borderWidth: 3,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  AvatarInnerRing: {
    borderWidth: 1,
    height: 128,
    width: 128,
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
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

  Username: {
    color: colors.palette.blueBFF,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginTop: 7
  } as TextStyle,

  Divider: {
    height: 12,
    width: 120,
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
    fontFamily: fonts.semibold,
    fontSize: 14
  } as TextStyle,

  Amount: {
    fontFamily: fonts.bold,
    fontSize: 14
  } as TextStyle,

  ButtonContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  Button: {
    borderRadius: 8,
    borderWidth: 1,
    height: 40,
    width: CAROUSEL_CARD_WIDTH / 2 - 32
  } as ViewStyle,

  TableButton: {
    marginLeft: 22
  } as ViewStyle,

  ViewAllEventButton: {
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
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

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
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5
  } as ViewStyle,

  NeighbourDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    marginHorizontal: 5
  } as ViewStyle,

  FarDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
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
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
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
    top: -71,
    alignSelf: 'center'
  } as ViewStyle,

  LastItemAvatarImage: {
    height: '100%',
    width: '100%'
  } as ImageStyle,

  LastCardDataImage: { height: 132, width: 211 } as ImageStyle,
  Carousel: { marginTop: 32 } as ViewStyle,

  statsTitle: {
    fontFamily: fonts.semibold,
    fontSize: 24,
    color: colors.palette.yellow72

  } as TextStyle,

  StatsSubtitle: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.yellow72
  } as TextStyle,

  StatsInnerCard: {
    height: 92,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.black032,
    borderWidth: 0.5,
    borderColor: colors.palette.black032
  } as ViewStyle,

  StatsRowContainer: {
    flexDirection: 'row',
    gap: 16
  } as ViewStyle,

  StatsRowsContainer: {
    top: 76,
    gap: 16,
    marginHorizontal: 16
  } as ViewStyle
})
