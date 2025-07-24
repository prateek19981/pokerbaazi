import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360
const CAROUSEL_CARD_WIDTH = Device.screenWidth - 44

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    marginBottom: 24,
    overflow: 'hidden',
    paddingBottom: 16
  } as ImageStyle,
  ContainerImage: {
    height: 622 * WIDTH_SCALE,
    width: '100%',
    position: 'absolute',
    top: 0,
    zIndex: -10
  } as ImageStyle,
  Container1: {
    marginTop: 16,
    paddingHorizontal: 16
  } as ViewStyle,
  Text1: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: palette.white
  } as TextStyle,
  Text2: {
    fontSize: 32,
    fontFamily: fonts.bold,
    color: palette.white
  } as TextStyle,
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
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 8,
    backgroundColor: palette.white008,
    borderWidth: 0,
    marginHorizontal: 16
  } as ViewStyle,

  ViewAllEventButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: palette.white
  } as TextStyle,

  TableButtonTitle: {
    color: colors.palette.blue04
  } as TextStyle,

  ButtonTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: palette.white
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
    marginHorizontal: 5,
    backgroundColor: colors.palette.white12
  } as ViewStyle,

  NeighbourDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    marginHorizontal: 5,
    backgroundColor: colors.palette.white12
  } as ViewStyle,

  FarDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    marginHorizontal: 5,
    backgroundColor: colors.palette.white12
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
  Carousel: { marginTop: 0 } as ViewStyle,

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
  } as ViewStyle,

  CardContainer: {
    backgroundColor: palette.blueA19,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.grey4C,
    padding: 16,
    margin: 16
  } as ViewStyle,

  TournamentNameCont: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20
  } as ViewStyle,

  TournamentName: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: palette.greyD3D,
    width: '80%'
  } as TextStyle,

  Date: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: palette.grey9D
  } as TextStyle,

  FinalTableButton: {
    borderColor: palette.white,
    borderRadius: 8,
    marginTop: 16,
    paddingVertical: 12
  } as ViewStyle
})
