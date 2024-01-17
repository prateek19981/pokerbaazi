import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  BottomContainer: {
    flex: 1,
  } as ViewStyle,

  BottomNavigator: {
    width: 300,
    height: 100,
  } as ViewStyle,

  TabBarIOS: {
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.MINI_TOURNEY
  } as ViewStyle,

  TabBarAndroid: {
    paddingBottom: 0,
    height: Device.tabBarHeight,
    backgroundColor: colors.palette.black,
  } as ViewStyle,

  Indicator: {
    height: 3,
    borderRadius: 4,
    backgroundColor: colors.palette.blue,
  } as ViewStyle,

  TabBarLabel: {
    fontSize: 12,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  MiniTourneyContainer: {
    flex: 1,
    left: '20%',
    width: '80%',
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    width: MODAL_WIDTH,
    backgroundColor: colors.modalBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute',
    alignSelf: 'center',
    top: 40,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  InsetTopView: {
    opacity: 0.6,
    backgroundColor: colors.palette.black11,
  } as ViewStyle,

  ModalContainer: {
    height: Device.screenHeight,
    width: MODAL_WIDTH,
    alignSelf: 'flex-end',
  } as ViewStyle,

  MainContainer: {
    width: MODAL_WIDTH,
    backgroundColor: colors.modalBackgroundColor,
    height: Device.screenHeight,
  } as ViewStyle,

  FlexOne: {
    flex: 1,
  } as ViewStyle,

  LottieError: {
    flex: 1,
    backgroundColor: colors.modalBackgroundColor
  } as ViewStyle,

  TabsContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  TabBar: {
    flex: 1,
    alignItems: 'center',
    height: 38,
    marginTop: 0,
    backgroundColor: colors.modalHeaderBackgroundColor
  } as ViewStyle,

  TabLabelContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  ActiveTabIndicator: {
    height: 3,
    width: 45,
    borderRadius: 4
  } as ViewStyle,

})
