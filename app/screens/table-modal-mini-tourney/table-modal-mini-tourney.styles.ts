import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create(Device.screenHeight === 667 ? {
  BottomContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  BottomNavigator: {
    width: 300,
    height: 100,
  },

  TabBarIOS: {
    backgroundColor: colors.palette.black,
    height: Device.screenHeight * 0.045,
    justifyContent: 'center',
    alignContent: 'center',
    marginBottom: -5
  } as ViewStyle,

  TabBarAndroid: {
    paddingBottom: 0,
    height: Device.tabBarHeight,
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  Indicator: {
    height: 2,
    borderRadius: 3,
    backgroundColor: colors.palette.blue,
  } as ViewStyle,

  TabBarLabel: {
    fontSize: 10,
    paddingBottom: 30,
    // justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  MiniTourneyContainer: {
    flex: 1,
    left: '20%',
    width: '80%',
  } as ViewStyle,
} : {
  BottomContainer: {
    flex: 1,
  } as ViewStyle,

  BottomNavigator: {
    width: 300,
    height: 100,
  },

  TabBarIOS: {
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  TabBarAndroid: {
    paddingBottom: 0,
    height: Device.tabBarHeight,
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  Indicator: {
    height: 3,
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
