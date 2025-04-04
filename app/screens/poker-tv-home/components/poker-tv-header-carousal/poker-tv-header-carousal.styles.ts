import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  CarousalContainer: {
    marginBottom: 10,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
    height: 278 * WIDTH_SCALE,
    width: Device.windowWidth
  },
  DividerStyle: { backgroundColor: colors.palette.greyA33, height: 2 },
  PaginationDotStyle: { marginHorizontal: 5, marginBottom: 24 },
  PaginationContainer: { marginTop: 16 }
})
