import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Modal: {
    flex: 1,
    width: Device.screenWidth * 0.75,
    alignSelf: 'flex-end',
  },
  BottomContainer: {
    flex: 1,
    height: Device.screenHeight * 0.6,
  } as ViewStyle,

  BottomNavigator: {
    width: Device.screenWidth * 0.3,
    height: Device.screenHeight * 0.05,
  },

  TabBarIOS: {
    height: Device.screenHeight * 0.06,
    justifyContent: 'center',
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  TabBarAndroid: {
    height: Device.screenHeight * 0.06,
    paddingBottom: 0,
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  Indicator: {
    height: Device.screenHeight * 0.003,
    borderRadius: 4,
    backgroundColor: colors.palette.blue,
  } as ViewStyle,

  TabBarLabel: {
    fontSize: 12,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  MiniTourneyContainer: {
    flex: 1,
    left: '20%',
    width: '80%',
  } as ViewStyle,
})
