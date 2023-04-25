import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 10,
    marginVertical: 8,
    borderRadius: 5
  } as ViewStyle,

  ListItem: {
    width: Device.screenWidth - 20,
    height: 58
  },
  DatePlaceholder: { height: 56, marginBottom: 5 },
  ContainerPlaceholder: { height: 330, marginBottom: 2 },
  ItemPlaceholder: { height: 20, marginBottom: 5 }

})
