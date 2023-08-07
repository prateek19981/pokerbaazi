import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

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
  },
  DatePlaceholder: { height: 64, marginBottom: 8 },
  ContainerPlaceholder: { height: 360, marginBottom: 4 },
  ItemPlaceholder: { height: 25, marginBottom: 6 }

})
