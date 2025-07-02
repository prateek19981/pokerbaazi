import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { TIMER_BG_ASPECT_RATIO } from '@assets'

const MARGIN_TOP_RATIO = 0.71
const MARGIN_TOP_RATIO_FT = 0.82
const CONTAINER_WIDTH = Device.tableWidth * 0.7
const CONTAINER_MARGIN_HORIZONTAL = (Device.screenWidth - CONTAINER_WIDTH) / 2
const CONTAINER_MARGIN_TOP = Device.tableShift + Device.tableHeight - Device.tableHeight * MARGIN_TOP_RATIO
const CONTAINER_MARGIN_TOP_FT = Device.tableShift + Device.tableHeight - Device.tableHeight * MARGIN_TOP_RATIO_FT

const BG_HEIGHT = 58 * Device.tableScale
const BG_WIDTH = BG_HEIGHT * TIMER_BG_ASPECT_RATIO
const BG_MARGIN_TOP = - 4 * Device.tableScale

const LOTTIE_SIZE = 34 * Device.tableScale
const BREAK_LABEL_HEIGHT = 17 * Device.tableScale
const BREAK_CONTENT_PADDING = 8 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    zIndex: Z_INDEX_MODALS.TOURNEY_BREAK,
    flexDirection: 'column-reverse',
    position: 'absolute',
    marginLeft: CONTAINER_MARGIN_HORIZONTAL,
    top: CONTAINER_MARGIN_TOP,
    width: CONTAINER_WIDTH,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContainerFT: {
    top: CONTAINER_MARGIN_TOP_FT
  } as ViewStyle,

  BreakTimerBackground: {
    width: BG_WIDTH,
    height: BG_HEIGHT,
    marginTop: BG_MARGIN_TOP,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ImageStyle,

  BreakLottie: {
    width: LOTTIE_SIZE,
    height: LOTTIE_SIZE
  } as ImageStyle,

  BreakLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: BREAK_LABEL_HEIGHT,
    minWidth: 107 * Device.tableScale,
    backgroundColor: colors.palette.black00,
    borderTopLeftRadius: 6 * Device.tableScale,
    borderTopRightRadius: 6 * Device.tableScale,
    paddingHorizontal: 4 * Device.tableScale
  } as ViewStyle,

  BreakLabel: {
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  DigitContainerStyle: {
    width: 20 * Device.tableScale,
    borderRadius: 0
  } as ViewStyle,

  DigitTextStyle: {
    fontSize: 30 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  ColonContainer: {
    marginHorizontal: 2 * Device.tableScale
  } as ViewStyle,

  ColonText: {
    fontSize: 26 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  FTBreakContent: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: (BG_HEIGHT / 2) + BG_MARGIN_TOP + LOTTIE_SIZE + BREAK_LABEL_HEIGHT,
    width: '100%',
    paddingTop: (BG_HEIGHT / 2) + BREAK_CONTENT_PADDING,
    paddingBottom: BREAK_CONTENT_PADDING
  } as ViewStyle,

  ContentTitle: {
    fontSize: 11 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB,
    marginHorizontal: 6 * Device.tableScale
  } as TextStyle,

  ContentMessage: {
    marginTop: 4 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginHorizontal: 6 * Device.tableScale,
    textAlign: 'center'
  } as TextStyle,

  TourneyStatsOuterContainer: {
    width: '75%'
  } as ViewStyle,

  TourneyStatsContainer: {
    height: 26 * Device.tableScale,
    marginTop: 8 * Device.tableScale,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  TourneyStatsText: {
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TourneyStatsArrow: {
    marginLeft: 2 * Device.tableScale,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle
})
