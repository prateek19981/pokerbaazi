import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    width: 162,
    height: 44,
  }as ViewStyle,

  RewardsButton: {
    position: 'absolute',
    bottom: 40 * Device.tableScale,
    right: 60,
    zIndex: 2
  } as ViewStyle,

  RewardsTextContainer: {
    position: 'absolute',
    bottom: 40 * Device.tableScale,
    right: -210,
    width: 180,
    height: 44,
    borderColor: colors.palette.yellowF5E,
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: colors.palette.brown01B,
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 20,
  },

  RewardsContainer: {
    height: 44,
    width: 44,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: colors.palette.yellowF5E,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 11,
  },

  RewardImage: {
    width: '70%',
    height: '70%'
  },

  RewardsText: {
    color: colors.palette.yellow87F,
    fontSize: 13
  }
})
