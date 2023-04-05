import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 0,
    width: Device.screenWidth,
    height: 43
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    marginVertical: 9
  } as TextStyle,

  IndicatorStyle: {
    height: 3,
    width: 110,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (Device.screenWidth / 4 - 15) / 2,
  } as ViewStyle,

  IndicatorHiddenStyle: {
    height: 3,
    width: 110,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (Device.screenWidth / 4 - 15) / 2,
    opacity: 0
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  HeaderRightIcon: {
    marginLeft: 8,
  } as ViewStyle,

  HeaderView: {
    backgroundColor: colors.palette.blue04,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
  } as ViewStyle,

  TitleText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  IconBack: {
    height: 40,
    width: 40
  } as ViewStyle,

  CarouselContainer: {
    marginTop: 16
  } as ViewStyle,

})
