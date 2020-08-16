import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '../../../app/theme'

export const styles = StyleSheet.create({
  HeaderRight: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  } as ViewStyle,

  ListHeader: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ListHeaderTitle: {
    padding: 15,
    color: colors.palette.blue,
  } as ViewStyle,

  ListItemTitle: {
    fontWeight: 'bold',
    color: colors.palette.blue,
  } as ViewStyle,

  ListItemSubtitle: {
    fontSize: 12
  } as ViewStyle,

  Empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Disabled: {
    opacity: 0.5
  },
})
