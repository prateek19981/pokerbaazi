import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  },
  HeaderImageContainer: {
    marginTop: -1
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7
  } as ViewStyle
}))
