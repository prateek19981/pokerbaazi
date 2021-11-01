import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  AlignItemCenter: {
    alignItems: 'center',
  } as ViewStyle,

  PendingStageIndicator: {
    backgroundColor: colors.palette.yellow42
  } as ViewStyle,

  StageCircularIndicator: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: colors.palette.green22,
  } as ViewStyle,

  StageReachedIndicator: {
    backgroundColor: colors.palette.green22,
  } as ViewStyle,

  MissedStageIndicator: {
    backgroundColor: colors.palette.black40
  } as ViewStyle,

  LineIndicator: {
    height: 40,
    width: 2,
    backgroundColor: colors.palette.green22
  } as ViewStyle,

  ActiveIndicator: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: colors.palette.red49
  } as ViewStyle,

  AnimatedActiveIndicatorView: {
    zIndex: 1
  } as ViewStyle,

  AnimatedActiveIndicator: {
    opacity: 0.3,
    position: 'absolute',
  } as ViewStyle,

  InactiveLineIndicator: {
    height: 40,
    width: 2,
    backgroundColor: colors.palette.greyF2
  } as ViewStyle,

  CurrentLineIndicator: {
    height: 55,
    width: 2,
    backgroundColor: colors.palette.greyF2
  } as ViewStyle,

  InactiveIndicator: {
    height: 12,
    width: 12,
    borderRadius: 6,
    borderColor: colors.palette.greyF2,
    borderWidth: 1
  } as ViewStyle,

})
