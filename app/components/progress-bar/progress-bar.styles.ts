import { StyleSheet, ViewStyle } from 'react-native'

import { colors } from '../../theme'

export const styles = StyleSheet.create({
  Wrapper: {
    height: 10,
    borderRadius: 7,
    backgroundColor: colors.palette.lighterGrey,
    overflow: 'hidden',
  } as ViewStyle,

  Progress: {
    height: 10,
    backgroundColor: colors.palette.darkBlue,
  } as ViewStyle,
})
