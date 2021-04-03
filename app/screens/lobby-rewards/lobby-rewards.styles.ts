import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../utils/device'

const superFontSize = Math.floor(30 * 0.6)
const superlineHeight = superFontSize * 1.1

export const styles = StyleSheet.create({

  Container: {
    // backgroundColor: colors.palette.greyF2,
    flex: 1,
    // height: '100%',
    // padding: 0,
  } as ViewStyle,

  SuperStyle: {
    // textAlignVertical: 'top',
    fontFamily: fonts.medium,
    fontSize: superFontSize,
    lineHeight: superlineHeight
  },

  RegularStyle: {
    fontFamily: fonts.medium,
    marginLeft: 8,
    fontSize: 30
  } as TextStyle,

  ScreenHeaderContainer: {
    backgroundColor: colors.palette.greyF2,
    marginTop: 15
  } as ViewStyle,

  ScreenHeaderCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: Device.screenWidth,
    backgroundColor: colors.palette.greyF2
  } as ViewStyle,

  TabBarContainer: {
    flex: 1,
    marginTop: 12
  } as ViewStyle,

  FaqTabContainer: {
    position: 'absolute',
    top: 11,
    right: 10
  } as ViewStyle,

  FaqTab: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  FaqTabTextContainer: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black00
  } as ViewStyle,

  FaqText: {
    color: colors.palette.black00,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 14
  } as TextStyle
})
