import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-ofc.config'

const CARD_TRACKER_POSITION = Device.screenHeight / 2 - 49 * Device.tableScale
const CARD_TRACKER_HEIGHT = 120 * Device.tableScale
const CARD_TRACKER_WIDTH = 26 * Device.tableScale
const POINTER_LOTTIE_SIZE = 40 * Device.tableScale
const POINTER_LEFT = 0
const POINTER_TOP = CARD_TRACKER_POSITION + CARD_TRACKER_HEIGHT

export const styles = StyleSheet.create({
  Container: {
    width: CARD_TRACKER_WIDTH,
    height: CARD_TRACKER_HEIGHT,
    backgroundColor: colors.palette.black35,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    position: 'absolute',
    top: CARD_TRACKER_POSITION,
    left: 0,
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    zIndex: Z_INDEX_BLOCKS.CARD_TRACKER_MINI,
  },

  BorderRadius0: {
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },

  CountText: {
    fontSize: 9 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    position: 'absolute',
    right: -2 * Device.tableScale,
    bottom: -1 * Device.tableScale,
  },

  SuitIcon: {
    width: 16,
    height: 16,
  },

  TrackerBackground: {
    backgroundColor: colors.palette.transparent,
    position: 'absolute',
    top: 0,
    left: 0,
    width: Device.screenWidth,
    height: Device.screenHeight,
    zIndex: Z_INDEX_BLOCKS.CARD_TRACKER,
  } as ViewStyle,

  CardTrackerContainer: {
    position: 'absolute',
    flexDirection: 'column',
    alignItems: 'center',
    height: CARD_TRACKER_HEIGHT,
    justifyContent: 'space-evenly',
    top: CARD_TRACKER_POSITION,
    left: 26 * Device.tableScale,
    borderWidth: 1.5 * Device.tableScale,
    borderLeftWidth: 0,
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    backgroundColor: colors.palette.greenA32,
    borderColor: colors.palette.green548,
    paddingHorizontal: 4,
    overflow: 'hidden'
  },

  RanksContainer: {
    justifyContent: 'space-between',
  },

  RankRow: {
    height: 22.5 * Device.tableScale,
    flexDirection: 'row',
  },

  RankContainer: {
    width: 14 * Device.tableScale,
    height: 18 * Device.tableScale,
    borderRadius: 2,
    backgroundColor: colors.palette.black42,
    marginRight: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  RankText: {
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.green999,
    textAlign: 'center',
    opacity: 0.3,
  },

  RankTextSel: {
    opacity: 1,
  },

  CardTrackerTextContainer: {
    justifyContent: 'center',
    textAlignVertical: 'center',
    alignItems: 'center',
    height: 24 * Device.tableScale,
  },

  CardTrackerText: {
    fontSize: 11 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
  },

  LeftArrow: {
    transform: [{ rotateZ: '180deg' }],
    marginLeft: 2,
  },

  RightArrow: {
    marginLeft: 2
  },

  PointerLottieContainer: {
    position: 'absolute',
    top: POINTER_TOP,
    left: POINTER_LEFT,
    zIndex: 21,
  },

  PointerLottie: {
    top: -4 * Device.tableScale,
    width: POINTER_LOTTIE_SIZE,
    height: POINTER_LOTTIE_SIZE,
    transform: [{ scale: 2 * Device.tableScale }],
  },

  CardTrackerHelperTextContainer: {
    paddingLeft: 4 * Device.tableScale,
    backgroundColor: colors.palette.blackT90,
    borderRadius: 8 * Device.tableScale,
    paddingHorizontal: 6 * Device.tableScale,
    paddingVertical: 6 * Device.tableScale,
    marginLeft: 4 * Device.tableScale,
    maxWidth: 240 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  CardTrackerHelperText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 11 * Device.tableScale,
  } as TextStyle,
})
