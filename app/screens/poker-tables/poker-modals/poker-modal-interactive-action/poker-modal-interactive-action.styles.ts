import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { actionBottomPlacement } from '../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.RIT_ACTION,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    gap: 10
  } as ViewStyle,

  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    gap: 6,
    width: '100%',
    zIndex: Z_INDEX_MODALS.RIT_ACTION
  } as ViewStyle,

  ActionInfoButton: {
    gap: 122,
    flexDirection: 'row-reverse'
  } as ViewStyle,

  ActionInfoContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 0.5
  } as ViewStyle,

  ActionText: {
    position: 'absolute',
    backgroundColor: colors.palette.grey25,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    paddingHorizontal: 24
  } as TextStyle,

  EvCashoutText: {
    width: 95,
    borderRadius: 8,
    height: 14,
    fontSize: 10,
    lineHeight: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    position: 'absolute',
    top: 3,
    backgroundColor: colors.palette.grey25,
    textAlign: 'center'
  } as TextStyle,

  EvCashoutInfoContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 6,
    gap: 6
  } as ViewStyle,

  EvCashoutPotInfo: {
    flexDirection: 'row',
    gap: 2
  } as ViewStyle,

  EvCashoutPot: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  EvCashoutPotAmount: {
    color: colors.palette.yellowF7
  } as TextStyle,

  EvCommonBackground: {
    zIndex: -1,
    height: 58,
    width: 156
  } as ImageStyle,

  RitCommonBackground: {
    zIndex: -1,
    height: 36,
    width: 156
  } as ImageStyle

})
