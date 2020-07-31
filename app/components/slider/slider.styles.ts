import { ViewStyle, StyleSheet } from 'react-native'

export const sliderStyles = StyleSheet.create({
  Wrapper: {
    justifyContent: "space-between",
    alignItems: 'center',
    width: '100%',
  } as ViewStyle,

  PanGestureContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  TapGestureContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,
})
