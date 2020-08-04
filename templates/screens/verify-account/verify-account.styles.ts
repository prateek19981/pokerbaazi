import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '../../../app/theme'

export default StyleSheet.create({
  Root: {
    backgroundColor: colors.palette.grey_F2,
    flex: 1,
  } as ViewStyle,
  Primary: {
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  } as ViewStyle,
  NavigatorContainer: {
    flex: 1,
    height: 43,
  } as ViewStyle,
})
