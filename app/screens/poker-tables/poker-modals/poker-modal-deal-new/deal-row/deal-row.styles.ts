import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { DEAL_WIDTH, ICM_WIDTH, PAYOUT_WIDTH, RANK_WIDTH, ROW_HEIGHT, STACK_WIDTH } from '../poker-modal-deal-new.style'

export const styles = StyleSheet.create({

  FieldContainer: {
    height: ROW_HEIGHT,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.sideDrawerSeparatorColorV2
  } as ViewStyle,

  FieldContainerTopRow: {
    borderTopWidth: 0,
    borderTopColor: colors.palette.transparent
  } as ViewStyle,

  FieldCell: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RankText: {
    width: RANK_WIDTH
  } as ViewStyle,

  UsernameText: {
    flex: 1,
    alignItems: 'flex-start'
  } as ViewStyle,

  StackText: {
    width: STACK_WIDTH
  } as ViewStyle,

  PayoutText: {
    width: PAYOUT_WIDTH
  } as ViewStyle,

  IcmText: {
    width: ICM_WIDTH,
    flexDirection: 'row'
  } as ViewStyle,

  DealText: {
    width: DEAL_WIDTH
  } as ViewStyle,

  RowInfoText: {
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  MovementIconContainer: {
    width: 10
  } as ViewStyle,

  MovementIcon: {
    height: 8,
    width: 8,
    marginRight: 6
  } as ImageStyle,

  CheckIcon: {
    color: colors.palette.green48
  },

  CrossIcon: {
    color: colors.palette.red4E
  }
})
