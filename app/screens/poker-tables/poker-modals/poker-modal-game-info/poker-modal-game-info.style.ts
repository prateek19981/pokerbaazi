import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: Device.tableTabsTop + 44,
    left: (Device.screenWidth - 300) / 2,
    width: 306,
    height: 22,
    flexDirection: 'row',
    backgroundColor: colors.palette.black60,
    borderRadius: 100,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  GameInfoText: {
    fontSize: 8.5,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  GameLatencyInfo: {
    color: colors.palette.green48,
    fontFamily: fonts.medium
  } as TextStyle,

  HandIdText: {
    color: colors.palette.yellow03,
    fontFamily: fonts.medium
  } as TextStyle,
})
