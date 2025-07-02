import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../constants'
import { colors, fonts } from '@theme'
import { TIMER_BG_ASPECT_RATIO } from '@assets'

const BG_HEIGHT = 60
const BG_WIDTH = BG_HEIGHT * TIMER_BG_ASPECT_RATIO
const POPUP_HEIGHT = 568

const BREAK_LABEL_HEIGHT = 20
const BREAK_LABEL_WIDTH = 100
const LOTTIE_SIZE = 36

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: Z_INDEX_MODALS.TOURNEY_STATISTICS
  } as ViewStyle,

  SkillCardContainer: {
    opacity: 1,
    zIndex: Z_INDEX_MODALS.TOURNEY_STATISTICS
  } as ViewStyle,

  SkillCardContainerHidden: {
    opacity: 0
  } as ViewStyle,

  SkillBoardContainer: {
    zIndex: Z_INDEX_MODALS.TOURNEY_STATISTICS
  } as ViewStyle,

  OuterContainer: {
    width: POPUP_WIDTH,
    flexDirection: 'column-reverse',
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 1
  } as ViewStyle,

  OuterContainerHidden: {
    opacity: 0
  } as ViewStyle,

  Container: {
    width: '100%',
    height: POPUP_HEIGHT,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: 16,
    borderRadius: 16
  } as ViewStyle,

  ContainerWithTimer: {
    marginTop: -BG_HEIGHT / 2,
    height: POPUP_HEIGHT + BG_HEIGHT / 2
  } as ViewStyle,

  PopupHeadingText: {
    color: colors.palette.white,
    fontSize: 14,
    marginTop: 4,
    marginBottom: 8,
    fontFamily: fonts.medium
  } as TextStyle,

  PopupHeadingTextTimer: {
    marginTop: BG_HEIGHT / 2
  } as TextStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TabContainer: {
    height: 38,
    marginTop: 16,
    flexDirection: 'row',
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    marginHorizontal: 12,
    borderRadius: 100,
    overflow: 'hidden'
  } as ViewStyle,

  TabLabelContainer: {
    alignItems: 'center',
    flex: 1,
    borderWidth: 0.5,
    borderColor: colors.palette.transparent,
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  TabLabelContainerActive: {
    borderRadius: 100,
    borderColor: colors.palette.white12,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.greyBDB,
    fontFamily: fonts.medium,
    fontSize: 13
  } as TextStyle,

  TabLabelTextActive: {
    color: colors.palette.white
  } as TextStyle,

  BreakContainer: {
    flexDirection: 'column-reverse',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BreakLabelContainer: {
    top: -5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: BREAK_LABEL_HEIGHT,
    width: BREAK_LABEL_WIDTH,
    backgroundColor: colors.palette.black00,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    paddingHorizontal: 4
  } as ViewStyle,

  BreakLabel: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  BreakLottie: {
    top: -8,
    width: LOTTIE_SIZE,
    height: LOTTIE_SIZE
  } as ImageStyle,

  TimerContainer: {
    width: BG_WIDTH,
    height: BG_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ImageStyle,

  DigitContainerStyle: {
    width: 24,
    borderRadius: 0
  } as ViewStyle,

  DigitTextStyle: {
    fontSize: 30,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  ColonContainer: {
    marginHorizontal: 2
  } as ViewStyle,

  ColonText: {
    fontSize: 26,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle
})
