import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts, pokerTableColors } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { TOURNEY_MODAL_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  ModalContainer: {
    height: Device.screenHeight,
    width: TOURNEY_MODAL_WIDTH,
    alignSelf: 'flex-end'
  } as ViewStyle,

  MainContainer: {
    width: TOURNEY_MODAL_WIDTH,
    backgroundColor: pokerTableColors.sideDrawerBackgroundColorV2,
    height: Device.screenHeight
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.MINI_TOURNEY
  } as ViewStyle,

  BottomContainer: {
    flex: 1
  } as ViewStyle,

  BottomNavigator: {
    width: 300,
    height: 100
  } as ViewStyle,

  TabBarIOS: {
    backgroundColor: colors.palette.black
  } as ViewStyle,

  TabBarAndroid: {
    paddingBottom: 0,
    height: Device.tabBarHeight,
    backgroundColor: colors.palette.black
  } as ViewStyle,

  Indicator: {
    height: 3,
    borderRadius: 4,
    backgroundColor: colors.palette.blue
  } as ViewStyle,

  TabBarLabel: {
    fontSize: 12,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center'
  } as TextStyle,

  MiniTourneyContainer: {
    flex: 1,
    left: '20%',
    width: '80%'
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute',
    alignSelf: 'center',
    top: 40,
    bottom: 0,
    left: 0,
    right: 0
  } as ViewStyle,

  Container: {
    flex: 1
  } as ViewStyle,

  FlexOne: {
    flex: 1
  } as ViewStyle,

  LottieError: {
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  TabsContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  TabBar: {
    flex: 1,
    alignItems: 'center',
    height: 38,
    marginTop: 0,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  TabLabelContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  ActiveTabIndicator: {
    height: 3,
    width: 45,
    borderRadius: 4
  } as ViewStyle

})
