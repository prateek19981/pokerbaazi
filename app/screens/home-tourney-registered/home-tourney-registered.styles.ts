import { ViewStyle } from 'react-native'
import { Device } from '@utils'
import { createStyleSheet } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  HeaderView: {
    marginTop: 10
  } as ViewStyle,

  EmptyListComponent: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '80%'
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    paddingHorizontal: 20
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8
  } as ViewStyle
}))
