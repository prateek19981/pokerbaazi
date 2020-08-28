import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ModalStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  DescriptionText: {
    fontSize: 20,
    fontFamily: fonts.regular,
    lineHeight: 24,
    color: colors.palette.white,
    textAlign: 'center',
  },

  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: Device.windowWidth,
  } as ViewStyle,

  PopupContainer: {
    height: '40%',
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black57,
    borderRadius: 15,
  } as ViewStyle,

  BlastRaysImage: {
    position: 'absolute',
    top: '0%',
  } as ImageStyle,

  VictoryImage: {
    position: 'absolute',
    top: '-30%',
  } as ImageStyle,

  CongratulationsImage: {
    marginTop: 20,
  } as ImageStyle,

  Header: {
    marginBottom: 33,
  },
  Footer: {
    marginTop: 16,
  },
})
