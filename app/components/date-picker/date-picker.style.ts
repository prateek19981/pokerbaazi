import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ViewContainer: {
    alignSelf: 'stretch',
  } as ViewStyle,

  ModalBackDrop: {
    flex: 1
  } as ViewStyle,

  ModalViewMiddle: {
    height: 45,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 10,
    backgroundColor: colors.palette.white,
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyEDE,
    zIndex: 2,
  } as ViewStyle,

  done: {
    color: colors.palette.blueAFF,
    fontWeight: '600',
    fontSize: 17,
    paddingTop: 1,
    paddingRight: 11,
  } as ViewStyle,
})
