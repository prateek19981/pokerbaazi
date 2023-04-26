import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HeaderText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 15,
    margin: 10
  } as TextStyle,

  SwipeModalContainer: {
    justifyContent: 'flex-start'
  } as ViewStyle,

  ModalContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.inverseBlackWhiteColor,
    height: Device.screenHeight * 0.8
  } as ViewStyle,

  SegmentHeader: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 18,
    margin: 10,
    textAlign: 'center',
    fontFamily: fonts.medium
  } as TextStyle,

  SegmentItemContainer: {
    borderTopWidth: 1,
    borderColor: colors.inverseBlackWhiteColor,
    alignItems: 'center',
    padding: 15
  } as ViewStyle,

  SegmentItemLabel: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 13,
    textAlign: 'center',
    fontFamily: fonts.regular
  } as TextStyle,

})
