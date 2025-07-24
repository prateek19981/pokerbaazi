import { createStyleSheet } from '@theme'
import {  ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  HomeUserListContainer: {
    marginBottom: 24,
    backgroundColor: colors.palette.blueB2A,
    position: 'relative'
  } as ViewStyle,

  DisplayNone: {
    display: 'none'
  } as ViewStyle
}))
