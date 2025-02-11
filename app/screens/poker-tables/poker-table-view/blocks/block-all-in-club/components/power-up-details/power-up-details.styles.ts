import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'
import { colors, fonts } from '@theme'
import { POWER_UP_BORDER_RADIUS, POWER_UP_HEIGHT, POWER_UP_WIDTH } from '../../block-all-in-club.styles'
import { Device } from '@utils'

export const POWER_UP_DETAILS_OFFSET = 6 * Device.tableScale

export const styles = StyleSheet.create({

  AllInClubDetails: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.LEADERBOARD - 1,
    borderRadius: POWER_UP_BORDER_RADIUS,
    paddingLeft: POWER_UP_HEIGHT + POWER_UP_DETAILS_OFFSET,
    height: POWER_UP_HEIGHT,
    width: POWER_UP_WIDTH,
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  GradientText: {
    opacity: 0
  } as TextStyle,

  TargetHeader: {
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.palette.whiteT80
  } as TextStyle,

  TargetAction: {
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.red4C,
    textTransform: 'uppercase'
  } as TextStyle,

  TargetDefault: {
    color: colors.palette.green04
  } as TextStyle,

  TargetOthers: {
    color: colors.palette.orangeC3E
  } as TextStyle,

  Target30Mins: {
    color: colors.palette.yellow533
  } as TextStyle,

  DetailsBackgroundImage: {
    height: 70 * Device.tableScale,
    width: 70 * Device.tableScale,
    position: 'absolute',
    right: 0,
    bottom: -10 * Device.tableScale
  } as ImageStyle

})
