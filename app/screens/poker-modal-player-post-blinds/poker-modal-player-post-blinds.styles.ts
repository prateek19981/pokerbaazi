import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'center',
    // justifyContent: 'left',
    alignItems: 'center',
    position: 'absolute',
    display: 'none',
    bottom: Device.insetBottom + Device.verticalScale(6),
    marginHorizontal: 5,
    zIndex: 10,
    alignSelf: 'center',
  },

  ButtonContainer: {
    alignItems: 'center',
  },

  Button: {
    width: 150,
    maxWidth: 150,
  }
})
