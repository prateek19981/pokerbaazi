import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device/index'

export const styles = StyleSheet.create({
  addSimilar: {
    marginVertical: 10,
    backgroundColor: colors.palette.grey,
    padding: 10,
    borderRadius: 10,
  },
  addSimilarText: {
    color: colors.palette.white,
  },
  scroll: {
    height: '100%',
  },
  view: {
    flex: 1,
    width: Device.windowWidth,
    borderWidth: 5,
    borderColor: colors.palette.red
  },
  tabs: {
    marginVertical: 10,
    paddingVertical: 10,
    alignSelf: 'stretch',
  },
  tabsContent: {
    flexGrow: 1,
    justifyContent: 'center',
    height: 60,
  },
  tabView: {
    padding: 10,
    borderRadius: 10,
    borderColor: colors.palette.white,
    shadowColor: colors.palette.blue,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTabView: {
    backgroundColor: colors.palette.white,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.palette.blue0A,
    padding: 5,
  },
  selectedTabText: {
    color: colors.palette.blue01,
  }
})
