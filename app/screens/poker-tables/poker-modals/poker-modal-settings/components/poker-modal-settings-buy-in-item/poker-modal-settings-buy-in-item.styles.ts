import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  BuyInPreferenceContainer: {
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey152
  } as ViewStyle,

  BuyInItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  SettingsIconTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  SettingsTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  InfoView: {
    backgroundColor: colors.palette.black00,
    padding: 5,
    paddingHorizontal: 5,
    paddingVertical: 5,
    maxWidth: 225,
    height: 'auto'
  } as ViewStyle,

  InfoText: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  BuyInPreferenceInfoIcon: {
    height: 16,
    width: 16,
    marginLeft: 8,
  } as ImageStyle,

  ItemDesc: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    fontSize: 10,
    marginVertical: 4,
    paddingHorizontal: 16,
  } as TextStyle,

  SliderContainer: {
    justifyContent: 'center',
    width: Device.screenWidth,
    alignSelf: 'center',
  } as ViewStyle,

})
