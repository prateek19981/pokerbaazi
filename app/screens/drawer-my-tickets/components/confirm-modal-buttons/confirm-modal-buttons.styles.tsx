import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any): StyleSheet.NamedStyles<ObjectType> =>
  StyleSheet.create({
    CrossContainer: {
      position: 'absolute',
      right: 14,
      top: 19,
      paddingHorizontal: 5,
      zIndex: 2
    } as ViewStyle,

    Container: {
      backgroundColor: colors.palette.white,
      borderColor: colors.palette.whiteO1
    } as ViewStyle
  })
