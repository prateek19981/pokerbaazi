import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-ofc.config'

const BUTTON_BOTTOM_POSITION = 40 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    width: 162,
    height: 44,
  } as ViewStyle,

  RewardsButton: {
    position: 'absolute',
    bottom: BUTTON_BOTTOM_POSITION,
    right: 60,
    zIndex: Z_INDEX_BLOCKS.OFC_REWARDS_BUTTON
  } as ViewStyle,

  RewardsTextContainer: {
    position: 'absolute',
    bottom: BUTTON_BOTTOM_POSITION,
    right: -210,
    width: 190,
    height: 44,
    borderColor: colors.palette.yellowF5E,
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: colors.palette.brown01B,
    zIndex: Z_INDEX_BLOCKS.OFC_REWARDS_BUTTON - 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 25,
    paddingLeft: 5,
  } as ViewStyle,

  RewardsContainer: {
    height: 44,
    width: 44,
    borderRadius: 44,
    borderWidth: 2,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  RewardImage: {
    width: 35,
    height: 35,
  } as ImageStyle,

  CircularProgress: {
    height: 44,
    width: 44,
    position: 'absolute',
  } as ViewStyle,

  RewardsText: {
    color: colors.palette.yellow87F,
    fontSize: 13
  } as TextStyle
})
