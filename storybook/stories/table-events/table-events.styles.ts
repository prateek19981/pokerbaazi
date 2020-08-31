import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const dividerColor = StyleSheet.hairlineWidth < 1 ? colors.palette.greyC1 : 'rgba(0, 0, 0, 0.12)'

export const styles = StyleSheet.create({
  HeaderRight: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  } as ViewStyle,

  ListHeader: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ListHeaderTitle: {
    fontSize: 14,
    padding: 15,
    color: colors.palette.blue,
    fontFamily: fonts.regular,
  } as TextStyle,

  LoginButton: {
    margin: 1,
    width: 100,
  } as ViewStyle,

  LoginTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  LabelNavigator: {
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  LoginButtonContainer: {
    width: 100,
  } as ViewStyle,

  ListItemSubtitle: {
    fontSize: 12,
    fontFamily: Device.isAndroid ? 'monospace' : 'Courier',
  } as TextStyle,

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  DisabledButton: {
    opacity: 0.5,
  } as ViewStyle,

  HeaderButtons: {
    paddingHorizontal: 4,
  } as ViewStyle,

  ListItemTitle: {
    color: colors.palette.blue,
    fontSize: 12,
    marginBottom: 4,
    fontFamily: Device.isAndroid ? 'monospace' : 'Courier',
  } as TextStyle,

  StoryDescription: {
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: fonts.regular,
  } as TextStyle,

  TabContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 35,
    justifyContent: 'space-between',
    alignItems: 'center',
    // borderWidth: 2,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderColor: dividerColor,
  } as ViewStyle,

  TableTabsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    // paddingRight: !joinSimilarDisabled ? 10 : 0,
    alignItems: 'center',
    height: 35,
    backgroundColor: colors.palette.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: dividerColor,
  } as ViewStyle,

  TabLabel: {
    fontSize: 12,
    lineHeight: 21,
    flex: 1,
    // borderWidth: 2,
    textAlign: 'center',
  } as TextStyle,

  CrossTabContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 25,
    height: 35,
    // borderWidth: 2,
  } as ViewStyle,

  TabPlusContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 25,
  } as ViewStyle,
})
