import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'
import device from '../../../app/utils/device'

const width = device.screenWidth

export default StyleSheet.create({
  Container: {
    flexGrow: 1,
  },
  Wrapper: {
    backgroundColor: colors.palette.white,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  TopContainer: {
    height: 90,
    backgroundColor: colors.palette.blue_04,
  } as ViewStyle,

  InputContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    margin: 20,
    height: 42,
  } as ViewStyle,

  InitialLayout: {
    width: width,
    height: 43,
  },

  IndicatorStyle: {
    height: 3,
    width: 107,
    backgroundColor: colors.palette.blue_04,
    marginHorizontal: (width / 2 - 107) / 2,
  },

  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },

  CouponInputText: {
    height: 40,
    width: 140,
    fontFamily: fonts.regular,
    color: colors.palette.grey_B1,
    fontSize: 14,
    lineHeight: 17,
    marginLeft: 20,
    alignSelf: 'center',
  } as TextStyle,

  ApplyText: {
    position: 'absolute',
    right: 17,
    fontFamily: fonts.regular,
    color: colors.palette.blue_04,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,

  TabsContainer: {
    height: 43,
    backgroundColor: colors.palette.white,
    flex: 1,
  } as ViewStyle,

  TabsShadowContainer: {
    backgroundColor: colors.palette.white,
    height: 43,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,
})
