import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1, backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  FilterContainer: {
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 5
  } as ViewStyle,

  FilterContainerBanners: {
    marginTop: 0,
  } as ViewStyle,

  FlatListContainer: {
    flex: 1,
    paddingTop: 16
  } as ViewStyle,

  CardConatiner: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginHorizontal: 16,
    marginBottom: 16
  } as ViewStyle,

  CardName: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  CardNameText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'left'
  } as TextStyle,

  Description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'left',
    color: colors.palette.grey70
  } as TextStyle,

  ValueText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'left'
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.grey70
  } as TextStyle,

  ValueConatiner: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginTop: 30
  } as ViewStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center'
  } as ViewStyle,

  EmptyList: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute'
  } as ViewStyle,
})
