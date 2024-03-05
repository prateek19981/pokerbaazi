import { Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const ContainerColors: string[] = [
  colors.palette.transparent,
  colors.palette.black75,
  colors.palette.black00,
  colors.palette.black75,
  colors.palette.transparent
]

export const IndicatorColor = colors.palette.blueBED

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    minHeight: 50 * Device.tableScale,
    paddingVertical: 6 * Device.tableScale,
  } as ViewStyle,

  TitleContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6 * Device.tableScale,
  } as ViewStyle,

  HitSlop: {
    top: 4 * Device.tableScale,
    bottom: 4 * Device.tableScale,
    left: 4 * Device.tableScale,
    right: 4 * Device.tableScale
  } as Insets,

  MessageContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6 * Device.tableScale
  } as ViewStyle,

  MessageImage: {
    width: 40 * Device.tableScale,
    height: 40 * Device.tableScale,
  },

  HeaderImage: {
    width: 12 * Device.tableScale,
    height: 12 * Device.tableScale,
  },

  TitleText: {
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.semibold,
    color: colors.palette.blueBED,
    marginHorizontal: 6 * Device.tableScale,
  } as TextStyle,

  MessageText: {
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.blueBED,
    marginHorizontal: 6 * Device.tableScale,
    textAlign: 'center',
  } as TextStyle,

  TimerContainer: {
    marginVertical: 6 * Device.tableScale,
  },
})
