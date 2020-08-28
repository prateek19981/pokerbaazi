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
