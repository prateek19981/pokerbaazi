import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  },
  ModalBackground: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden'
  } as ViewStyle
}))
