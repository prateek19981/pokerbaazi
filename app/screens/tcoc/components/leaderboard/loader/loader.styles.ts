import { createStyleSheet } from '@theme'
import { Device } from '@utils'
import { ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  ShimmerPlaceholderContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth,
    borderRadius: 5
  } as ViewStyle,

  ListItem: {
    width: Device.screenWidth,
    height: 56,
    marginBottom: 8
  } as ViewStyle,
  DatePlaceholder: { height: 64, marginBottom: 8 } as ViewStyle,
  ContainerPlaceholder: { height: 360, marginBottom: 4 } as ViewStyle,
  ItemPlaceholder: { height: 25, marginBottom: 6 } as ViewStyle
}))
