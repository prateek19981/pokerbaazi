import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  SwipeContentStyle: {
    // paddingTop: 40,
    justifyContent: 'flex-end'
  },

  SwipeContainerStyle: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  Container: {
    backgroundColor: colors.palette.white,
    height: 350,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  } as ViewStyle,

  CrossIconContainer: {
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingRight: 10
  } as ViewStyle,

  ModalContentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1
  } as ViewStyle

})
