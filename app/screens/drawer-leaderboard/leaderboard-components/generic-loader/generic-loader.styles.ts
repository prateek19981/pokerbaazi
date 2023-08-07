import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  ShimmerPlaceholderContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: colors.palette.black,
    flex: 1
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth,
    borderRadius: 5
  } as ViewStyle,

  ListItem: {
    width: Device.screenWidth - 10,
    height: 80,
    marginBottom: 8
  },
  CarousalPlaceholder: { height: 64, marginVertical: 20, width: Device.screenWidth - 50 },
})
