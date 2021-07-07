import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  SwipeContentStyle: {

  },

  SwipeContainerStyle: {

  } as ViewStyle,

  Container: {
    borderRadius: 21,
    backgroundColor: colors.palette.white,
    // height: 350,
    marginHorizontal: 17
  } as ViewStyle,

  CrossIconContainer: {
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingRight: 10,
  } as ViewStyle,

  ModalContentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  Button: {
    backgroundColor: colors.palette.greyF5
  },

  ButtonText: {
    color: colors.palette.grey9E
  }
})
