import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'
import { POPUP_WIDTH } from '../constants.ts'

export const RANK_WIDTH = 40
export const STACK_WIDTH = 60
export const PAYOUT_WIDTH = 60
export const ICM_WIDTH = 80
export const DEAL_WIDTH = 40
export const FOOTER_HEIGHT = 100
export const LABEL_HEIGHT = 40
export const ROW_HEIGHT = 40

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.DEAL_LIST
  } as ViewStyle,

  Container: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  LoaderContainer: {
    flex: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 14
  } as TextStyle,

  QuestionMarkContainer: {
    marginLeft: 6
  } as ViewStyle,

  QuestionMark: {
    color: colors.palette.white
  },

  ProgressContainer: {
    height: 30,
    position: 'absolute',
    right: 12,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ProgressNumberContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ProgressNumberText: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  ContentContainer: {
    marginHorizontal: 10,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: 12,
    overflow: 'hidden'
  } as ViewStyle,

  TableHeaderContainer: {
    height: LABEL_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TitleText: {
    color: colors.sideDrawerHeaderTextColorV2,
    fontFamily: fonts.medium,
    fontSize: 12,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  } as TextStyle,

  RankText: {
    width: RANK_WIDTH
  } as TextStyle,

  UsernameText: {
    flex: 1,
    textAlign: 'left'
  } as TextStyle,

  StackText: {
    width: STACK_WIDTH
  } as TextStyle,

  PayoutText: {
    width: PAYOUT_WIDTH
  } as TextStyle,

  IcmText: {
    width: ICM_WIDTH
  } as TextStyle,

  DealText: {
    width: DEAL_WIDTH
  } as TextStyle,

  RowContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  ButtonContainer: {
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    height: FOOTER_HEIGHT
  } as ViewStyle,

  GlowButtonContainer: {
    flex: 0,
    height: 40,
    width: 180
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 12
  } as TextStyle,

  DealInfoText: {
    color: colors.sideDrawerSecondaryContentTextColorV2,
    fontFamily: fonts.medium,
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center'
  } as ViewStyle,

  ButtonReject: {
    borderRadius: 8,
    backgroundColor: colors.palette.redAE3,
    width: 120,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RejectButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 12
  } as TextStyle,

  /////

  FieldContainer: {
    height: 40,
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.palette.grey
  } as ViewStyle,

  FieldCellRow: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row'
  } as ViewStyle,

  HeaderSpace: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginRight: 16
  } as ViewStyle,

  TimerContainer: {
    alignItems: 'flex-start',
    paddingLeft: 16
  } as ViewStyle,

  AnimatedBg: {
    width: '100%',
    position: 'absolute',
    top: 0,
    height: 40,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  MovementIconContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  MovementIcon: {
    height: 8,
    width: 8,
    marginRight: 4
  } as ImageStyle,

  FlexRow: {
    flexDirection: 'row'
  } as ViewStyle,

  CheckIcon: {
    color: colors.palette.green48
  },

  CrossIcon: {
    color: colors.palette.red4E
  },

  RowInfoText: {
    fontFamily: fonts.regular,
    fontSize: 12
  } as TextStyle
})
