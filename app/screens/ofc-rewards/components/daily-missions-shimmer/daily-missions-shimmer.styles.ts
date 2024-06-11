import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'
import { OFC_REWARD_TAB_BAR_HEIGHT } from '@constants'

export const styles = StyleSheet.create({
  ListLoaderContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: (Device.isIOS ? 44 : 50) + OFC_REWARD_TAB_BAR_HEIGHT + Device.statusBarHeight,
    backgroundColor: colors.palette.white,
  },

  FullScreenLoaderContainer: {
    top: (Device.isIOS ? 44 : 50) + Device.statusBarHeight,
  },

  FullScreenHeaderStyle: {
    height: 212,
  },

  HeaderShimmer: {
    width: '100%',
    height: 160,
    marginBottom: 8,
    backgroundColor: colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },

  Shimmer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },

  Flex1: { flex: 1 },
  Container: { paddingHorizontal: 18, paddingVertical: 9, flexDirection: 'row' },

  SimmerCol1: { height: '80%', width: 27, marginRight: 11 },
  SimmerCard: { height: 80, width: '100%' },
  marginTop31: { marginTop: 31 },
  marginTop24: { marginTop: 24 },

  BottomContainer: {
    marginHorizontal: 16,
    minHeight: 140,
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 30,
  },
  LastSimmer: { height: 40, width: '100%' },
})
