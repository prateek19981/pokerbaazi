import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  Header: {
    width: '80%',
    left: '20%',
  },
  BottomContainer: {
    flex: 1,
    width: '80%',
    left: '20%',
  },
  BottomNavigator: {
    width: 300,
    height: 100,
  },
  TabBarIOS: {
    backgroundColor: colors.palette.black,
  },
  TabBarAndroid: {
    paddingBottom: 0,
    height: Device.tabBarHeight,
    backgroundColor: colors.palette.black,
  },
  Indicator: {
    height: 3,
    borderRadius: 4,
    backgroundColor: colors.palette.blue,
  },
  TabBarLabel: {
    fontSize: 12,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
