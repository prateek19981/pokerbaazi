import { ImageStyle, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  TableLeaderboardButton: {
    height: 38,
    width: 38,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) + 60,
    right: 10,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
  } as ViewStyle,
  LeaderboardIcon: {
    height: 40,
    width: 40,
    zIndex: 1
  } as ImageStyle,
  CircleProgress: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.palette.black18,
    borderRadius: 25,
    zIndex: -1
  },
  timeContainer: {
    position: 'absolute',
    right: 35,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    zIndex: -2,
    opacity: 0,
    bottom: 2
  },
  timeInnerContainer: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 10,
    alignSelf: 'stretch'
  },
  TimeText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 10,
    textTransform: 'uppercase'
  } as TextStyle
})
