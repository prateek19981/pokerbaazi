import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'

export const makeStyle = createStyleSheet((colors) => ({
  InfoModalContainer: {
    paddingVertical: 0,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden'
  } as ViewStyle,

  HeaderBg: {
    position: 'absolute',
    top: 0,
    right: -2,
    width: 160,
    height: 80
  }
}))
