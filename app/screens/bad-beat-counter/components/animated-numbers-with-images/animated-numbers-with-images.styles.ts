import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    overflow: 'hidden',
    justifyContent: 'center',
  } as ViewStyle,

  NumbersContainer: {
    overflow: 'hidden',
  } as ViewStyle,

  NumberText: {
    width: 30,
    height: 30,
  } as TextStyle,
})
