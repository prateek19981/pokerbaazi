import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ScrollToTopContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    position: 'absolute',
    bottom: 100,
    right: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  ScrollToTopContainerNonBlur: {
    backgroundColor: isDark ? colors.palette.white75 : colors.palette.black75
  } as ViewStyle,

  IconBack: {
    height: 32,
    width: 32,
    transform: [
      { rotate: '90deg', }
    ]
  } as ViewStyle,
})
