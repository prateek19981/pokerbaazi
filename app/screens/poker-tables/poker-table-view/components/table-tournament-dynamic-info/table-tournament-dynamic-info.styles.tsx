import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { DETAILS_OPACITY } from '../../blocks/block-details-new/block-details-new.style'

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TableName: {
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.semibold,
    opacity: DETAILS_OPACITY,
    marginVertical: 2 * Device.tableScale
  } as TextStyle,

  RankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    justifyContent: 'center'
  } as ViewStyle,

  RankIcon: {
    height: 10 * Device.tableScale,
    width: 10 * Device.tableScale,
    marginRight: 4 * Device.tableScale
  }
})
