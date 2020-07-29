import { ViewStyle, StyleSheet } from 'react-native'

import { colors } from '../../theme'

// TODO: change color like in logo

export const styles = StyleSheet.create({
  Wrapper: {
    height: 10,
    borderRadius: 7,
    backgroundColor: colors.palette.lightGrey,
    overflow: 'hidden'
  } as ViewStyle,

  Progress: {
    height: 10,
    backgroundColor: colors.palette.blue

  } as ViewStyle,
})
