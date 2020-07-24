import { TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({
  Wrapper: {
    backgroundColor: palette.white,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  NavigationTextNormal: {
    fontSize: 16,
    color: palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  NavigationTextSelected: {
    fontSize: 20,
    color: palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  FilterButtonsPanelWrapper: {
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  FilterButtonsPanelContainer: {
    marginVertical: 6,
    zIndex: 1,
  } as ViewStyle,
})
