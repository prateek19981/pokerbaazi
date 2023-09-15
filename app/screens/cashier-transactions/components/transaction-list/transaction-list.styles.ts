import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 13,
    elevation: 5,
  } as ViewStyle,

  EmptyViewContainer: {
    marginVertical: 50,
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,

})
