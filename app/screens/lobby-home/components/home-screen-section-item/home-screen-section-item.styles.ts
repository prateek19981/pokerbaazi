import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBanner: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  SectionBannerShadow: {
    borderRadius: 20,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  } as ViewStyle,

  ItemTitle: {
    fontSize: 10,
    color: colors.palette.grey4F4F,
    fontFamily: fonts.regular,
    marginTop: 12
  } as TextStyle,

  TimerContainer: {
    position: 'absolute',
    bottom: 0,
    top: 0,
    right: 10,
    justifyContent: 'center'
  } as ViewStyle,

  TimerSubContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  TimerText: {
    color: colors.palette.goldE3,
    fontFamily: fonts.bold,
    fontSize: 32
  } as TextStyle,

  TimerUnitText: {
    fontSize: 12,
    textAlign: 'center'
  } as TextStyle,

  TimerDescription: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.goldE3,
  } as TextStyle

})
