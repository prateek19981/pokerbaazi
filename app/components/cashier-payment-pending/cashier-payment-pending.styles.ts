import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const TIMER_WIDTH = 150
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  PaginationDots: {
    position: 'absolute',
    top: 5,
    right: 0,
    left: 0,
    zIndex: 10
  } as ViewStyle,

  Background: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  SubContainer: {
    flex: 1
  } as ViewStyle,

  HeaderIcon: {
    alignSelf: 'flex-end'
  } as ViewStyle,

  PendingNote: {
    backgroundColor: colors.palette.yellow0D4,
    padding: 10,
    borderRadius: 8,
    marginVertical: 20,
    alignItems: 'center',
    marginHorizontal: 26
  } as TextStyle,

  NoteTextPrimary: {
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  ContentContainer: {
    position: 'absolute',
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  LottieContainer: {
    position: 'absolute',
    height: Device.horizontalScale(200),
    width: Device.horizontalScale(200),
  } as ViewStyle,

  CustomLottieView: {
    height: '100%',
    width: '100%',
  } as ViewStyle,

  ProcessingContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 150
  } as ViewStyle,

  ClockIcon: {
    width: 20,
  } as ViewStyle,

  ProcessingText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    height: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  AwaitsText: {
    position: 'absolute',
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    fontSize: 10,
    textAlign: 'center',
    width: 150,
    fontFamily: fonts.regular,
  } as TextStyle,

  Timer: {
    position: 'absolute',
    width: TIMER_WIDTH,
    color: colors.inverseBlackWhiteColor,
    fontSize: 45,
    fontFamily: fonts.semibold,
    textAlign: 'center',
  } as TextStyle,

})
