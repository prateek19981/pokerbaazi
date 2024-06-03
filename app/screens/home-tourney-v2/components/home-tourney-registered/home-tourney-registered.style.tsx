import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderView: {
    marginTop: 10
  } as ViewStyle,
})
