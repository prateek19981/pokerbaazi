import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.black18,
    flex: 1,
    height: '100%',
    padding: 0,
  } as ViewStyle,
  HeaderContainer: {
    backgroundColor: colors.palette.black18,
  } as ViewStyle,
})
