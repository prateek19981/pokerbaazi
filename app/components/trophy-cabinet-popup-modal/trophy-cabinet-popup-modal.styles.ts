import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../screens/poker-tables/poker-table-view/poker-table-view.config.ts'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.tableScale

const aspectRatio = 360 / 472
export const styles = StyleSheet.create({
  ShadowView: {
    backgroundColor: colors.palette.black75
  } as ViewStyle,
  ContainerBackground: {
    // flex: 1,
    // maxHeight: Device.screenHeight / 1.5,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,
  HandleIndicatorStyle: {
    display: 'none'
  } as ViewStyle,

  Modal: {
    // zIndex: Z_INDEX_MODALS.TROPHY_INFO_MODAL
  },

  ModalContainer: {
    justifyContent: 'flex-end',
    bottom: -10

  },

  ModalContentContainerStyle: {
    overflow: 'visible'
  },

  Container: {
    // flex: 1,
    // backgroundColor: colors.palette.white

    // justifyContent: 'flex-end'
    // alignSelf: 'flex-end'
    // marginTop: Device.screenHeight / 1.5
    // top: 100,
  } as ViewStyle,

  AbsoluteBackdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  FlexBackDrop: {
    // flex: 1
  } as ViewStyle,

  BackgroundImage: {
    width: '100%',
    // flexGrow: 1,
    height: '100%',
    position: 'absolute'
    // zIndex: 0,
    // borderTopRightRadius: 25,
    // borderTopLeftRadius: 25
    // overflow: 'visible'
  } as ImageStyle,

  TrophyImageContainer: {
    position: 'absolute',
    alignItems: 'center',
    top: -90 * WIDTH_SCALE,
    pointerEvents: 'box-none',
    alignSelf: 'center',
    justifyContent: 'flex-end'
  } as ViewStyle,

  BoxBackImage: {
    width: 232 * WIDTH_SCALE,
    height: 196 * WIDTH_SCALE
  } as ImageStyle,

  BoxFrontImage: {
    width: 232 * WIDTH_SCALE,
    position: 'absolute',
    height: 62 * WIDTH_SCALE
  } as ImageStyle,

  TrophyImage: {
    width: 148 * Device.tableScale,
    position: 'absolute',
    height: 148 * Device.tableScale,
    bottom: 15 * Device.tableScale
  },

  Trophy: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  TournamentName: {
    color: colors.palette.white,
    fontSize: 20 * Device.tableScale,
    lineHeight: 24 * Device.tableScale,
    marginTop: 10 * Device.tableScale,
    marginBottom: 6 * Device.tableScale,
    textAlign: 'center',
    fontFamily: fonts.bold
    // width: 296 * Device.tableScale
  } as TextStyle,

  TournamentDetailsContainer: {
    // marginTop: 129
  } as ViewStyle,

  CenteredContent: {
    alignItems: 'center',
    justifyContent: 'center'
    // marginBottom: 54 * WIDTH_SCALE
  } as ViewStyle,

  BorderContainerStyle: {
    width: 296 * WIDTH_SCALE,
    height: 132 * WIDTH_SCALE,
    alignItems: 'center'
  } as ViewStyle,

  BorderStyle: {
    width: '100%',
    height: '100%'
    // position: 'absolute'
  } as ImageStyle,

  Star: {
    width: 12 * WIDTH_SCALE,
    height: 12 * WIDTH_SCALE,
    top: -6
  } as ImageStyle,

  ParticipantsRow: {
    flexDirection: 'row'
  } as ViewStyle,

  ParticipantContainer: {
    top: -12,
    marginHorizontal: 28 * WIDTH_SCALE
  } as ViewStyle,

  ParticipantStyle: {
    color: colors.palette.white,
    fontSize: 20,
    fontFamily: fonts.regular
  } as TextStyle,

  ParticipantBoldStyle: {
    color: colors.palette.white,
    fontSize: 20,
    fontFamily: fonts.semibold
  } as TextStyle,

  ParticipantsText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  DateStyle: {
    borderRadius: 8,
    paddingVertical: 8,
    width: 248 * WIDTH_SCALE,
    backgroundColor: colors.palette.grey012,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 16
  } as ViewStyle,

  // DateText: {
  //   fontSize: 12,
  //   fontFamily: fonts.regular,
  //   color: colors.palette.greyBDB,
  //   marginLeft: 4 * WIDTH_SCALE
  // } as TextStyle,

  WonTextContainer: {
    // alignItems: 'center'
    // justifyContent: 'center'
    // position: 'absolute'
    // top: 100 * WIDTH_SCALE
  } as ViewStyle,

  WonImageContainer: {
    width: 268 * WIDTH_SCALE,
    height: 62 * WIDTH_SCALE
  } as ViewStyle,

  WonBackground: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  // WonText: {
  //   fontSize: 20,
  //   fontFamily: fonts.semibold,
  //   color: colors.palette.yellow9C7,
  //   position: 'absolute'
  // } as TextStyle,

  WonTextBold: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.palette.yellow9C7
  } as TextStyle,

  Button: {
    paddingVertical: 12,
    // flex: 1,
    marginBottom: 34,
    marginHorizontal: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.yellow197,
    // zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
    // alignSelf: 'flex-end'
  } as ViewStyle,

  Title: {
    marginLeft: 8 * WIDTH_SCALE,
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black212,
    lineHeight: 24
  } as TextStyle,

  ScreenCapture: {
    marginTop: 70
  } as ViewStyle,

  CarouselStyle: {
    overflow: 'visible',
    zIndex: 2,
    // flex: 1,
    // backgroundColor: colors.palette.white,
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25
  } as ViewStyle,

  LottieViewContainer: {
    position: 'absolute',
    right: 0,
    left: 0,
    alignItems: 'center'
  } as ViewStyle,

  Confetti: {
    width: 300 * WIDTH_SCALE,
    height: 300 * WIDTH_SCALE
  } as ViewStyle,

  WinnerInfoWrapper: {
    height: 174 * Device.tableScale,
    overflow: 'visible',
    marginTop: 10 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  WonSectionBorderImg: {
    width: 296 * Device.tableScale,
    height: 131 * Device.tableScale,
    position: 'absolute',
    bottom: 31 * Device.tableScale,
    alignItems: 'center'
  } as ImageStyle,

  EntriesContainer: {
    width: 150 * Device.tableScale,
    height: 46 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'space-around',
    position: 'relative',
    top: -6 * Device.tableScale
  } as ViewStyle,

  EntriesImage: {
    width: 12 * Device.tableScale,
    height: 12 * Device.tableScale
  } as ImageStyle,

  EntriesNumber: {
    fontSize: 20 * Device.tableScale,
    lineHeight: 24 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.greyD3D,
    top: -6 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,

  EntriesText: {
    fontSize: 14 * Device.tableScale,
    lineHeight: 18 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.palette.greyA6A,
    textAlign: 'center'
  } as TextStyle,

  DateContainer: {
    backgroundColor: colors.palette.grey012,
    width: 248 * Device.tableScale,
    height: 34 * Device.tableScale,
    borderRadius: 8 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 5 * Device.tableScale
  } as ViewStyle,

  DateImage: {
    height: 16 * Device.tableScale,
    width: 15 * Device.tableScale,
    marginRight: 5 * Device.tableScale
  } as ImageStyle,

  DateText: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.regular
  } as TextStyle,

  WonBackgroundImg: {
    width: 262 * Device.tableScale,
    height: 62 * Device.tableScale,
    position: 'absolute',
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  WonText: {
    fontSize: 20 * Device.tableScale,
    lineHeight: 24 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.goldC7
  } as TextStyle,

  TrophyIconContainer: {
    alignSelf: 'center',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: 230 * Device.tableScale,
    height: 154 * Device.tableScale,
    marginTop: -40 * Device.tableScale
  } as ViewStyle,

  TrophyIconBack: {
    width: 230 * Device.tableScale,
    height: 210 * Device.tableScale,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: -10 * Device.tableScale
  } as ImageStyle,

  TrophyIcon: {
    width: 100 * Device.tableScale,
    height: 150 * Device.tableScale,
    resizeMode: 'contain',
    bottom: 15 * Device.tableScale
  } as ImageStyle,

  TrophyIconFront: {
    position: 'absolute',
    width: 230 * Device.tableScale,
    height: 61 * Device.tableScale,
    resizeMode: 'contain'
  } as ImageStyle,

  Pagination: { marginBottom: 16 } as ViewStyle,

  CardContainer: { marginBottom: 16 }
})
