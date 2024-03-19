import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ListContainer: {
    width: '100%',
  } as ViewStyle,

  ContentContainer: {
    alignItems: 'center',
    paddingBottom: Device.insetBottom || 10
  } as ViewStyle,

  SoundButton: {
    marginHorizontal: 10,
    marginVertical: 10,
    backgroundColor: colors.palette.blue04,
    width: 100,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SoundText: {
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle
})
