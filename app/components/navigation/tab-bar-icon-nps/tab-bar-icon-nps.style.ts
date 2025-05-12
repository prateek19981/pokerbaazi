import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  MedalAnimation: {
    height: 49,
    width: 49,
    position: 'absolute'
  } as ViewStyle,

  MedalAnimationParent: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 48,
    width: 48,
    borderRadius: 24,
    marginBottom: 22,
    borderColor: colors.palette.white16,

    overflow: 'hidden'
  } as ViewStyle,

  MedalAnimationParentWithoutBorder: {
    height: 48,
    width: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
    marginBottom: 22,
    overflow: 'hidden'
  } as ViewStyle
})