import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

const AOF_BUTTON_WIDTH = 128

export const styles = StyleSheet.create({
  AofSubContainer: {
    flex: 1,
    width: AOF_BUTTON_WIDTH,
    height: 48,
  } as ViewStyle,

  ButtonCommonAof: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    bottom: 0,
  } as ImageStyle,
})
