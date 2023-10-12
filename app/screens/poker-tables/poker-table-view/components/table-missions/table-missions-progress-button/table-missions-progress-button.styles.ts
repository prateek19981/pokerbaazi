import { StatusBar, StyleSheet } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
    height: 40,
    width: 40,
    left: 10,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.blueE1E,
    zIndex: 2
  },
  CircularProgress: {
    height: 40,
    width: 40,
    position: 'absolute'
  },
  ButtonIcon: {
    height: 30,
    width: 30
  },
  ProgressViewContainer: {
    position: 'absolute',
    left: 55,
    zIndex: 3,
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 5,
  },
  Confetti: {
    position: 'absolute',
    alignSelf: 'center',
    width: Device.screenWidth,
    height: Device.screenHeight * 0.7,
  },
  MainContainer: {
    zIndex: 1
  }
})
