import { colors } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  UserHighlightContainer: {
    flexDirection: 'row',
    zIndex: -1,
    position: 'absolute',
    top: -10,
    bottom: -10,
    width: 50,
  } as ViewStyle,

  UserHighlight1: {
    backgroundColor: colors.palette.greyD9T20,
    height: '100%',
    width: 10
  } as ViewStyle,

  UserHighlight2: {
    backgroundColor: colors.palette.greyD9T20,
    height: '100%',
    width: 3,
    marginLeft: 2
  } as ViewStyle

})
