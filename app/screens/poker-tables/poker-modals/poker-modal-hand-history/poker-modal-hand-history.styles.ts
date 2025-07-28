import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { TOURNEY_MODAL_WIDTH } from '../constants'

const GAME_TYPE_BADGE_HEIGHT = 20

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    width: TOURNEY_MODAL_WIDTH,
    backgroundColor: colors.palette.black0E1
  } as ViewStyle,

  SafeAreaContainer: {
    height: '100%',
    backgroundColor: colors.palette.black0E1,
    paddingTop: Device.insetTop || 10
  } as ViewStyle,

  AbsoluteCenter: {
    position: 'absolute',
    top: 0,
    bottom: 40,
    right: 0,
    left: 0,
    alignSelf: 'center'
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.HAND_HISTORY
  } as ViewStyle,

  Icon: {
    height: 32,
    width: 32
  } as ImageStyle,

  CardHistoryContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center'
  } as ViewStyle,

  HeaderOptionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderTextContainer: {
    flexDirection: 'row',
    height: 34,
    paddingHorizontal: 16,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  HandHistoryIcon: {
    width: 26,
    height: 26
  } as ImageStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 15
  } as TextStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.black0E1,
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 20
  } as ViewStyle,

  StakeContainer: {
    width: '50%'
  } as ViewStyle,

  StakeContentContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  StakeText: {
    color: colors.palette.white06,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  IdContainer: {
    flex: 1,
    width: '50%',
    alignItems: 'flex-end'
  } as ViewStyle,

  IdText: {
    color: colors.palette.white
  } as TextStyle,

  FullFex: {
    flex: 1
  } as ViewStyle,

  RowDirectionBox: {
    flexDirection: 'row',
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  Tab: {
    height: '100%'
  } as ViewStyle,

  TabContainer: {
    flex: 1,
    flexDirection: 'row'
  } as ViewStyle,

  TabBar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.grayBE,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginTop: -2
  } as TextStyle,

  SelectedLabelText: {
    color: colors.palette.white
  } as TextStyle,

  BlueBarView: {
    position: 'absolute',
    backgroundColor: colors.palette.blue33A,
    height: 2,
    width: '100%',
    bottom: 0,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4
  } as ViewStyle,

  TabItems: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white
  },

  ActiveTabIndicator: {
    height: 3,
    width: 45,
    borderRadius: 4
  } as ViewStyle,

  FooterContainer: {
    flexDirection: 'row',
    height: 70 + Device.insetBottom / 2,
    paddingHorizontal: 36,
    backgroundColor: colors.palette.black252,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  TotalHistoryWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RecordText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.medium
  } as TextStyle,

  FooterActionContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  RecordHelperText: {
    color: colors.palette.grey9D9,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  HandReplayButton: {
    position: 'absolute',
    bottom: 60,
    right: 16
  } as ViewStyle,

  Center: {
    height: Device.windowHeight / 2 + 80,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'none'
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.black0E1
  } as ViewStyle,

  GameTypeBadge: {
    paddingHorizontal: 6,
    marginLeft: 6,
    height: GAME_TYPE_BADGE_HEIGHT,
    borderRadius: 4,
    borderCurve: 'continuous',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FakeGameTypeBadge: {
    height: GAME_TYPE_BADGE_HEIGHT
  } as ViewStyle,

  GameTypeBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle

})
