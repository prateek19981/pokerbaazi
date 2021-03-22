import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: Device.insetBottom + Device.verticalScale(6),
    // bottom: Device.insetBottom + Device.verticalScale(2),
    zIndex: 6,
  },

  ButtonContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 5,
  },
})
