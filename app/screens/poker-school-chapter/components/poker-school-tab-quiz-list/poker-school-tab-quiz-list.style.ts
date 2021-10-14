import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    paddingTop: 20,
    paddingBottom: 11
  } as ViewStyle,

  QuizTile: {
    borderRadius: 10,
    marginVertical: 6
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,
})
