import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    borderColor: 'white',
    height: 50,
    alignSelf: 'center',
    position: 'absolute',
    bottom: 30,
} as ViewStyle,

  InviteCodeContainer: {
    backgroundColor: colors.palette.redF27,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth - 32,
    alignSelf: 'center',
    borderRadius: 4,
    flexDirection: 'row'
  },

  CheckImage: {
    height: 12,
    width: 12,
  },

  InviteTitle: {
    fontSize: 12,
    color: colors.palette.white,
    marginLeft: 6
  },
})
