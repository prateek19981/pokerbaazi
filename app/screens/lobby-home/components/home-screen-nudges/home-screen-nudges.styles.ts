import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  PaginationDots: {
    position: 'absolute',
    bottom: 4,
    right: 0,
    left: 0
  } as ViewStyle,

  UpdateNudgeContainer: {
    bottom: 0,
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
    bottom: Device.isIOS ? Device.insetBottom + 45 : 58,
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
})
