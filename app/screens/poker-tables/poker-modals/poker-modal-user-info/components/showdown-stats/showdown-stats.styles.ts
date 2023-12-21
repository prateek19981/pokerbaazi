import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { POPUP_WIDTH } from '../../../constants'

export const PROGRESS_WIDTH = POPUP_WIDTH - 165

export const styles = StyleSheet.create({
  ShowDownProgressBackground: {
    width: PROGRESS_WIDTH,
    height: 8,
    backgroundColor: colors.palette.black,
    borderRadius: 100,
  } as ViewStyle,

  OverlappedShowdownProgress: {
    position: 'absolute',
    top: 1,
    height: 6,
    borderRadius: 100,
    width: 0,
  } as ViewStyle,

  WentToShowdownProgress: {
    backgroundColor: colors.palette.yellow42,
  } as ViewStyle,

  WonAtShowdownProgress: {
    backgroundColor: colors.palette.blueE3,
  } as ViewStyle,
})
