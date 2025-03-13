import {  StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  MedalAnimation: {
    width: 43,
    aspectRatio: 1
  } as ViewStyle,

  MedalAnimationParent: {
    borderWidth: 1,
    borderRadius: 43,
    borderColor: colors.palette.white16,
    marginBottom: 22,
    overflow: 'hidden'
  } as ViewStyle,

  MedalAnimationParentWithoutBorder: {
    borderRadius: 43,
    marginBottom: 22,
    overflow: 'hidden'
  } as ViewStyle
})
