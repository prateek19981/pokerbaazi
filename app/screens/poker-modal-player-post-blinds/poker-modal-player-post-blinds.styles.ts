import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignContent: 'flex-start',
    // justifyContent: 'left',
    alignItems: 'center',
    position: 'absolute',
    display: 'none',
    bottom: Device.insetBottom + Device.verticalScale(6),
    marginHorizontal: 5,
    zIndex: 10,
    alignSelf: 'flex-start',
  },

  ButtonContainer: {
    alignItems: 'center',
  },

  Button: {
    width: 150,
  }
})
