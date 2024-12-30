import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-ofc.config'
import { BOTTOM_POSITION, BUTTON_BORDER_RADIUS, BUTTON_SIZE, HORIZONTAL_POSITION, ICON_SIZE } from '../utils'

const REWARDS_BOTTOM_POSITION = BOTTOM_POSITION[1] * Device.tableScale
const REWARDS_RIGHT_POSITION = HORIZONTAL_POSITION[1] * Device.tableScale

export const styles = StyleSheet.create({

  RewardsButton: {
    position: 'absolute',
    bottom: REWARDS_BOTTOM_POSITION,
    right: REWARDS_RIGHT_POSITION,
    zIndex: Z_INDEX_BLOCKS.OFC_REWARDS_BUTTON
  } as ViewStyle,

  RewardsTextContainer: {
    position: 'absolute',
    bottom: REWARDS_BOTTOM_POSITION,
    right: -210,
    width: 190,
    height: BUTTON_SIZE,
    borderColor: colors.palette.yellowF5E,
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: colors.palette.brown01B,
    zIndex: Z_INDEX_BLOCKS.OFC_REWARDS_BUTTON - 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 25,
    paddingLeft: 5
  } as ViewStyle,

  RewardsContainer: {
    height: BUTTON_SIZE,
    width: BUTTON_SIZE,
    borderRadius: BUTTON_BORDER_RADIUS,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black50,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RewardImage: {
    width: ICON_SIZE,
    height: ICON_SIZE
  } as ImageStyle,

  CircularProgress: {
    position: 'absolute'
  } as ViewStyle,

  RewardsText: {
    color: colors.palette.yellow87F,
    fontSize: 13
  } as TextStyle
})
