import { HEADER_HEIGHT } from '@constants'
import { fonts, palette } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle } from 'react-native'

const ASPECT_RATIO_BG = 360 / 800
const ASPECT_RATIOS = 360 / 536

export const styles = StyleSheet.create({
  HeaderContainer: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: 1 },

  BackButtonContainer: { alignContent: 'center', flex: 0.3 },

  CenterContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  HeaderHeading: { height: 24, width: 111 } as ImageStyle,

  TrayImage: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 166,
    height: 116,
    position: 'absolute',
    zIndex: -1,
    bottom: 12
  },

  CarouselTrophyName: { textAlign: 'center', color: palette.yellow9C7, fontSize: 12, fontFamily: fonts.semibold, zIndex: 1, bottom: 2 },

  StageImageContainer: {
    position: 'absolute',
    height: Device.screenWidth / 1.17,
    width: Device.screenWidth,
    maxHeight: Device.screenHeight - Device.screenHeight / 2.2,
    bottom: Device.isIOS ? Device.insetBottom - 10 : 20,
    zIndex: -1
  },

  ShareButton: {
    width: Device.screenWidth - 32,
    height: 48,
    backgroundColor: palette.yellow197,
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    flexDirection: 'row',
    bottom: Device.isAndroid ? 0 : 5,
    borderRadius: 8
  },

  DropZone: {
  },

  CarouselContainer: { marginBottom: Device.isIOS ? Device.horizontalScale(90) : Device.horizontalScale(85), zIndex: 1 },

  Image: {
    alignSelf: 'center',
    width: 120,
    height: 120,
    zIndex: 2
  },

  Header: {
    width: Device.screenWidth,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    borderBottomWidth: 0,
    paddingHorizontal: 16,
    paddingTop: Device.statusBarHeight + 10,
    height: HEADER_HEIGHT
  },

  BackButton: { flex: 0.3, alignItems: 'flex-start', justifyContent: 'center', borderWidth: 1 },

  CabinetImage: { flex: 1, height: Device.screenWidth / ASPECT_RATIO_BG, width: Device.screenWidth, justifyContent: 'space-between' },

  MainContainer: { flex: 1 },

  Carousel: { overflow: 'visible', zIndex: 10 },

  CarouselTrophyImage: { resizeMode: 'cover', zIndex: 2 } as ImageStyle,

  DraggableContainer: {
    width: 166,
    height: 200,
    alignSelf: 'center'
  },

  StageImage: { height: '100%', width: '100%' } as ImageStyle,

  ButtonText: { fontSize: 16, fontFamily: fonts.medium, marginLeft: 8 } as TextStyle,

  CabinetTrophyName: {
    color: palette.yellow9C7,
    fontSize: 10,
    fontFamily: fonts.semibold,
    width: '100%',
    textAlign: 'center',
    marginTop: 6
  },

  RowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderColor: palette.whiteE9,
    marginVertical: 10,
    marginHorizontal: 10
  },
  ColumnStyle: {
    borderColor: palette.orange,
    alignItems: 'center'
  },
  GradientBox: {
    width: 71,
    height: 24,
    alignSelf: 'center',
    borderRadius: 100,
    shadowColor: palette.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.24,
    shadowRadius: 1,
    elevation: 3,
    overflow: 'hidden'
  },
  GradientBoxIntro: {
    width: 71,
    height: 24,
    alignSelf: 'center',
    borderRadius: 100,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.24,
    shadowRadius: 1,
    elevation: 3,
    overflow: 'hidden'
  },

  GradientBoxBlank: {
    width: 71,
    height: 24,
    alignSelf: 'center'
  },

  InnerBox: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100
  },

  EmptyUnArrangedSection: {
    width: 162,
    alignSelf: 'center',
    zIndex: 0
  },

  EmptyUnArrangedText: { width: 220, alignSelf: 'center', color: palette.white, fontSize: 12, textAlign: 'center', marginTop: 12 } as TextStyle,

  EmptyUnArrangedImage: { height: 88, width: '100%' } as ImageStyle,

  DraggableImage: { width: '100%', height: '100%' },

  DropZoneImage: {
    resizeMode: 'cover',
    height: Device.horizontalScale(96),
    width: Device.horizontalScale(96),
    bottom: Device.isIOS ? Device.horizontalScale(-9) : Device.horizontalScale(-4)
  },

  EventName: { fontSize: 12, color: palette.yellow072, marginLeft: 8 },

  BackGroundImage: { height: Device.screenHeight, width: '100%', position: 'absolute', zIndex: -2 },

  CabinetSection: { flexGrow: 1, maxHeight: Device.screenHeight / 2.2 },

  SelfImage: {
    height: Device.screenWidth / ASPECT_RATIOS,
    width: Device.screenWidth,
    position: 'absolute',
    zIndex: 0
  },

  CabinetDropSection: {
    height: '100%',
    flexWrap: 'wrap',
    borderColor: palette.whiteE9,
    flexDirection: 'row',
    justifyContent: 'center'
  },

  Event: { fontSize: 12, color: palette.yellow072, marginRight: 4 } as TextStyle,

  LightImage: { width: '100%', alignSelf: 'center', position: 'absolute', resizeMode: 'cover', height: '100%' },

  CustomCabinetRadialHole: {
    height: Device.horizontalScale(Device.screenHeight / 1.35),
    minHeight: Device.horizontalScale(Device.screenHeight / 1.35),
    maxHeight: Device.horizontalScale(Device.screenHeight / 1.35),
    position: 'absolute',
    zIndex: 2,
    top: -Device.horizontalScale(HEADER_HEIGHT + 10)
  },

  CarouselRadialHoleOverlay: { zIndex: 200 },
  TutorialActiveButtonOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    marginBottom: -Device.horizontalScale(40),
    height: '33%',
    zIndex: 20000,
    backgroundColor: palette.black00DD
  },

  Thumbnail: { height: '100%', width: '100%' },

  VideoContainer: { height: Device.screenHeight, width: Device.screenWidth, backgroundColor: palette.yellow7B },

  Container: { flex: 1, backgroundColor: palette.yellow7B },

  LoaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  ActivityIndicator: { marginBottom: 25 },

  LoaderText: { fontSize: 16, fontFamily: fonts.medium, opacity: 0.32, color: palette.white },

  CabinetSectionContainer: {
    paddingHorizontal: Device.horizontalScale(9),
    paddingBottom: Device.horizontalScale(1),
    paddingTop: Device.horizontalScale(9),
    height: Device.horizontalScale(Device.screenHeight / 2.0)
  }
})
