import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ScrollViewContainer: {
    width: '100%',
  } as ViewStyle,

  EmptyView: {
    width: 15,
  } as ViewStyle,

})
