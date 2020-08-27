import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    position: 'absolute',
    bottom: Device.isIOS ? 0 : 50,
  },
  ButtonContainer: {
    alignItems: 'flex-end',
    flexDirection: 'row',
  },
  ButtonSubContainer: {
    flex: 2,
    flexDirection: 'row',
  },
  ButtonCommon: {
    flex: 1,
    paddingHorizontal: 5,
    marginBottom: 20,
  },
  ButtonFold: {
    backgroundColor: colors.palette.redAE3,
  },
  ButtonCall: {
    backgroundColor: colors.palette.green4E,
  },
  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
  },
  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
  },
  ButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  },
})
