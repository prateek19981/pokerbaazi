import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  ListContainer: {
    marginTop: 12,
  } as ViewStyle,

  ListContentContainer: {
    // flexGrow: 1,
    marginHorizontal: 18
  } as ViewStyle,

  ItemSeparator: {
    marginVertical: 6
  } as ViewStyle,

  PromotionalCardContainer: {
    marginHorizontal: 18,
    marginTop: 24,
    marginBottom: 36
  } as ViewStyle,
})
