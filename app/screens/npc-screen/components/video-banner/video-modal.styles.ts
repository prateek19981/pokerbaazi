import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  InfoModalContainer: {
    justifyContent: 'flex-start'
  } as ViewStyle,
  HeaderContainerStyle: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,
  MainContainer: {
    position: 'relative',
    backgroundColor: colors.palette.black00,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  }
}))
