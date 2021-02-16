import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    display: 'none',
    width: Device.screenWidth,
    position: 'relative',
    bottom: Device.verticalScale(14),
    marginBottom: Device.insetBottom,
    height: 40,
    zIndex: 6,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20
  },

  ButtonContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
  },

  ButtonSubContainer: {
    flex: 2,
    flexDirection: 'row',
  },

  ButtonCommon: {
    flex: 1,
    paddingHorizontal: 5,
  },

  ButtonFold: {
    backgroundColor: colors.palette.redAE3,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
    borderRadius: 4
  } as ViewStyle,

  ButtonCall: {
    backgroundColor: colors.palette.green4E,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
    borderRadius: 4
  } as ViewStyle,

  ButtonRaise: {
    backgroundColor: colors.palette.orange15,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
    borderRadius: 4
  },

  ButtonRaiseCommon: {
    backgroundColor: colors.palette.green4E,
  },

  TableButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: 'center'
  }
})
