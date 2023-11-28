import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.black,
    flex: 1,
    height: '100%',
    padding: 0,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.black24,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey31,
    marginBottom: 10,
  } as ViewStyle,

  RowDirection: {
    flexDirection: 'row',
  } as ViewStyle,
})
