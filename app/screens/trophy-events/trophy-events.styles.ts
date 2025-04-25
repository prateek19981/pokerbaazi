import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { HEADER_HEIGHT } from '@constants'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE = Device.windowHeight / 780
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    height: '100%',
    width: '100%',
    backgroundColor: colors.palette.brown040
  } as ViewStyle,

  Header: {
    width: Device.screenWidth,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Device.statusBarHeight + 10,
    height: HEADER_HEIGHT,
    zIndex: 1
  },

  BackButtonContainer: { alignContent: 'center' } as ViewStyle,

  HeaderText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.brown116
  } as TextStyle,

  HeaderBackground: {
    height: HEADER_HEIGHT,
    width: Device.screenWidth,
    resizeMode: 'cover'
  } as ImageStyle,

  HeaderContainer: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: 1 } as ViewStyle,

  ScrollViewBackground: {
    position: 'absolute',
    resizeMode: 'cover',
    height: HEIGHT,
    width: WIDTH,
    zIndex: -1
  } as ImageStyle,

  TournamentDescriptionView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16 * HEIGHT_SCALE
  } as ViewStyle,

  TournamentDescription: {
    fontSize: 12,
    color: colors.palette.yellow9C7,
    position: 'absolute'
  } as TextStyle,

  GoldenBorder: {
    width: 328 * WIDTH_SCALE,
    height: 32 * WIDTH_SCALE,
    resizeMode: 'cover'
  } as ImageStyle,

  SectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16 * WIDTH_SCALE
  } as ViewStyle,

  Section: {
    marginTop: 24 * WIDTH_SCALE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 16 * WIDTH_SCALE
  },

  SectionFeature: {
    marginTop: 32 * WIDTH_SCALE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 16 * WIDTH_SCALE
  },

  SectionExtendedStyle: {
    marginBottom: 106
  } as ViewStyle,

  SectionTitle: {
    fontSize: 18,
    marginHorizontal: 8,
    fontFamily: fonts.semibold,
    color: colors.palette.yellow197
  },

  GoldenStreak: {
    width: 32,
    height: 10
  } as ImageStyle,

  GoldenStreakRotated: {
    width: 32,
    height: 10,
    transform: [{ rotateY: '180deg' }]
  } as ImageStyle,

  BoxContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16
  } as ViewStyle,

  Box: {
    width: 99 * WIDTH_SCALE,
    height: 124 * WIDTH_SCALE
  } as ViewStyle,

  BoxImageContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    paddingBottom: 12 * WIDTH_SCALE,
    paddingTop: 10 * WIDTH_SCALE,
    justifyContent: 'space-between'
  } as ViewStyle,

  BoxImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'absolute'
  } as ImageStyle,

  TrophyImageContainer: {
    width: 72 * WIDTH_SCALE,
    height: 72 * WIDTH_SCALE
  } as ViewStyle,

  TrophyImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain'
  } as ImageStyle,

  TournamentName: {
    fontSize: 9,
    color: colors.palette.yellow9C7,
    textAlign: 'center'
  } as TextStyle,

  Button: {
    width: WIDTH - 32,
    bottom: 34,
    height: 48,
    backgroundColor: colors.palette.yellow197,
    borderRadius: 8,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  } as TextStyle,

  VisitTournamentText: { fontSize: 16, fontFamily: fonts.medium } as TextStyle,

  BottomOverlay: { justifyContent: 'flex-end', height: 148, position: 'absolute', zIndex: 2, bottom: 0, width: Device.screenWidth },

  HeaderPlate: { height: 24, width: 134, alignSelf: 'center' } as ViewStyle,
  HeaderPlateImage: { height: '100%', width: '100%' } as ImageStyle,
  HeaderTitleContainer: { flex: 1 }
})
