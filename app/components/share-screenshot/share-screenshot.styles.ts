import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const IconWidth = 24

export const styles = StyleSheet.create({

  ModalStyle: {
    zIndex: 150,
    backgroundColor: colors.palette.black90
  } as ViewStyle,

  ModalContainerStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    height: '100%',
    width: '100%',
  } as ViewStyle,

  FooterContainer: {
    position: 'absolute',
    zIndex: 10000,
    bottom: Device.insetBottom,
    alignItems: 'center',
    alignSelf: 'center',
    width: 175,
  },

  ShareButton: {
    backgroundColor: colors.palette.green4E,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 50,
    borderRadius: 4,
    marginBottom: 14
  },

  ShareButtonText: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.regular
  },

  IconsContainer: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-around',
  },

  IconContainer: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: colors.palette.green4E,
    borderWidth: 1,
    borderRadius: 25,
    backgroundColor: colors.palette.blue48,
  } as ViewStyle,

  Screenshot: {
    width: Device.screenWidth,
    height: Device.screenHeight
  }

})
