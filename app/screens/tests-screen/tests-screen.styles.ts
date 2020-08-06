import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../theme'
import { Device } from '../../utils'

export const tinyCarousel = {
  width: Device.screenWidth - 40,
  height: 140,
  marginTop: 10,
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.73,
  height:
    Device.screenHeight -
    tinyCarousel.height -
    Device.tabBarHeight -
    tinyCarousel.marginTop -
    Device.statusBarHeight,
}

const blue = 'rgba(14, 34, 84, 0.7)'
const green = 'rgba(20, 84, 14, 0.5)'
const white = 'white'

export default StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  Version: {
    marginTop: 24,
  } as TextStyle,

  Button: {
    width: 80,
  } as ViewStyle,

  Lottie: {
    width: 130,
    height: 130,
  } as ViewStyle,

  TinyItem: {
    backgroundColor: blue,
    width: tinyCarousel.width - 5,
    height: tinyCarousel.height - 5,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  } as ViewStyle,

  MainItem: {
    backgroundColor: green,
    width: mainCarousel.itemWidth,
    height: mainCarousel.height,
    justifyContent: 'center',
    alignItems: 'center',
  },

  Text: {
    fontSize: 70,
    color: white,
  } as TextStyle,

  tableContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
  } as ViewStyle,

  tableButtons: {
    height: 30,
    justifyContent: 'center',
    borderWidth: 2,
  } as ViewStyle,
})
