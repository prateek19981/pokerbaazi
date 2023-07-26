import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ViewStatusInnerContainer: {
    // marginTop: 14,
    borderTopWidth: 1,
    borderColor: isDark ? colors.palette.black27 : colors.palette.greyEB,
    paddingVertical: 7,
    paddingHorizontal: 15,
    paddingBottom: 2,
    marginTop: 12
  } as ViewStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 8
  }as ViewStyle,

  StatusCircleContainer: {
    height: 10,
    width: 10,
    borderRadius: 5,
    borderColor: colors.palette.grey,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatusCircleContainerActive: {
    height: 10,
    width: 10,
    borderRadius: 5,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatusCircle: {
    backgroundColor: colors.palette.grey,
    height: 5,
    width: 5,
    borderRadius: 3
  } as ViewStyle,

  StatusCircleActive: {
    backgroundColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    height: 6,
    width: 6,
    borderRadius: 3
  } as ViewStyle,

  DashedLineContainer: {
    width: 10,
    alignItems: 'center'
  } as ViewStyle,

  DashedLine: {
    height: 6,
    width: 1,
    backgroundColor: colors.palette.grey,
  } as ViewStyle,

  LabelTextContainer: {
    marginLeft: 17,
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  } as ViewStyle,

  LabelText: {
    fontSize: 12,
    color: colors.inverseBlackWhiteColor,
    top: Device.isAndroid ? -4 : -1,
    fontFamily: fonts.medium
  } as TextStyle,

  LabelTextActive: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    top: Device.isAndroid ? -4 : -1
  } as ViewStyle,

  SubLabelText: {
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey909,
    top: Device.isAndroid ? -4 : -1,
    marginTop: 4
  } as TextStyle,

  IconStyle: {
    height: 14,
    width: 14
  }
})
