import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: Device.verticalScale(2),
    marginBottom: Device.insetBottom,
    zIndex: 6,
  },

  ButtonContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 5,
  },
})
