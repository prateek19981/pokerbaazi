import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexDirection: 'row',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'baseline'
  } as ViewStyle,

  NumbersContainer: {
    overflow: 'hidden'
  } as ViewStyle,

  NumberText: {
    fontSize: 50,
    color: colors.inverseWhiteBlackColor,
  } as TextStyle

})
