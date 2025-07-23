import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

export const styles = StyleSheet.create({
  ModalContainer: {
    height: Device.screenHeight,
    width: MODAL_WIDTH,
    alignSelf: 'flex-end'
  } as ViewStyle,

  MainContainer: {
    height: Device.screenHeight,
    width: MODAL_WIDTH,
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.STATS
  } as ViewStyle,

  StatsContainer: {
    flex: 1,
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    paddingTop: 52
  } as ViewStyle,

  HeaderTabsContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  TabContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  TabBar: {
    flex: 1,
    alignItems: 'center',
    height: 38,
    marginTop: 0,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  TabLabelContainer: {
    flex: 1,
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.palette.transparent
  } as ViewStyle,

  TabLabelTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  } as ViewStyle,

  RedDot: {
    height: 5,
    width: 5,
    borderRadius: 2.5,
    backgroundColor: colors.palette.redD5,
    position: 'absolute',
    right: -10
  } as ViewStyle,

  TabLabelText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 20
  } as TextStyle,

  ActiveTabBar: {
    borderBottomColor: colors.palette.blue100
  } as ViewStyle,

  ActiveTabIndicator: {
    height: 2,
    width: '50%',
    borderRadius: 4,
    backgroundColor: colors.palette.blue100,
    position: 'absolute',
    bottom: 0
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle
})
