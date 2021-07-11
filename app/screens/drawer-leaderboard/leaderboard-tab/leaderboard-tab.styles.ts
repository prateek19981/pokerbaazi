import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  FilterContainer: {
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 5,
  } as ViewStyle,

  FilterContainerBanners: {
    marginTop: 0,
  } as ViewStyle,

  FlatListContainer: {
    flex: 1,
    paddingTop: 16,
  } as ViewStyle,

  TournamentFlatListContainer: { paddingTop: 0 },
})
