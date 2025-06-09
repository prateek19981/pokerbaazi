import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

const TIMER_CONTAINER_TOP = -10

export const styles = StyleSheet.create({
  PaginationDots: {
    position: 'absolute',
    bottom: 4,
    right: 0,
    left: 0
  } as ViewStyle,

  UpdateNudgeContainer: {
    bottom: 0
  } as ViewStyle,

  MissionNudgeContainer: {
    bottom: 20,
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 2
  } as ViewStyle,

  LottieView: {
    height: 60,
    width: 60,
    transform: [{ scale: 0.85 }]
  } as ViewStyle,

  CarousalContainer: {
    position: 'absolute',
    bottom: Device.isIOS ? Device.insetBottom + 45 : 58
  } as ViewStyle,

  ViewButtonContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 36,
    backgroundColor: colors.palette.blue04,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ViewText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 15,
    marginRight: 2
  } as TextStyle,

  // My Tickets Nudge Styles
  MyTicketsNudgeContainer: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    padding: 16,
    position: 'absolute',
    left: 0,
    zIndex: 2,
    width: Device.screenWidth - 64
  } as ViewStyle,

  MyTicketsNudgeImage: {
    width: 20,
    height: 20,
    marginRight: 8
  } as ImageStyle,

  MyTicketsNudgeText: {
    color: colors.palette.black212,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium
  } as TextStyle,
  RightArrowImage: {
    width: 12,
    height: 12,
    marginLeft: 4
  } as ImageStyle,

  RectImage: {
    width: 54,
    height: 16,
    position: 'absolute',
    top: TIMER_CONTAINER_TOP,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 3,
    backgroundColor: colors.palette.transparent
  } as ImageStyle,

  TimerContainer: {
    top: TIMER_CONTAINER_TOP,
    flex: 1,
    zIndex: 1,
    position: 'absolute'
  } as ViewStyle,

  TimerText: {
    color: colors.palette.redF27,
    fontSize: 10
  } as TextStyle
})
