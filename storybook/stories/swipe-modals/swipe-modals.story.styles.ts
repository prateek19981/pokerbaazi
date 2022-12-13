import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    height: Device.screenHeight,
  },

  SwipeContainer: {
    backgroundColor: colors.palette.green8B,
    height: Device.screenHeight - 100,
  },

  Button: {
    width: 250,
    paddingVertical: 10,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 5
  },

  Title: {
    color: colors.palette.white,
    fontSize: 17
  },

  UseCaseContainer: {
    paddingHorizontal: 0,
    alignItems: 'center',
  }

})
