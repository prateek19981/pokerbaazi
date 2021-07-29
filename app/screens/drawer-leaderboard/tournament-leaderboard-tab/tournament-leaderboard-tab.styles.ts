import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  FlatListContainer: {
    flex: 1,
    paddingTop: 16,
  } as ViewStyle,

  TournamentFlatListContainer: { paddingTop: 0 },
})
