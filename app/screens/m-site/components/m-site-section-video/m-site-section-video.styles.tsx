import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

const BANNER_WIDTH = Device.screenWidth - 32

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.whiteFF,
  } as ViewStyle,
  VideoImage: {
    width: BANNER_WIDTH,
    height: (BANNER_WIDTH * 184) / 328,
  },
})
