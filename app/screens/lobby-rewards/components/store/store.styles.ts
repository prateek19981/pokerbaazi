import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  BaseContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  Container: {
    justifyContent: 'center',
    paddingTop: 10,
    flex: 1,
  } as ViewStyle,

  NoStoreDataContainer: {
    alignItems: 'center',
  } as ViewStyle,

  FooterLoader: {
    marginTop: 20,
    alignItems: 'center',
  } as ViewStyle,

  StoreContainer: {
    marginVertical: 8,
    marginHorizontal: 20,
  } as ViewStyle,

  TopContainer: {
    // flexDirection: 'row',
    // justifyContent: 'center',
    // paddingVertical: 8,
    borderBottomEndRadius: 8,
    borderBottomStartRadius: 8,
    borderBottomWidth: 1,
    borderColor: colors.palette.greyEB,
  } as ViewStyle,

  ImageView: {
    flex: 1,
    width: '100%',
  } as ImageStyle,

  StoreBody: {
    flexDirection: 'row',
    marginHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    paddingVertical: 8,
    justifyContent: 'space-between',
  } as ViewStyle,

  StoreBodyContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  } as ViewStyle,

  TitleText: {
    color: colors.palette.black00,
    textAlign: 'left',
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  DescriptionText: {
    color: colors.palette.greyB3,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'right',
    marginRight: 6,
  } as TextStyle,

  PriceContainer: {
    backgroundColor: colors.palette.green59,
    width: 50,
    borderRadius: 14,
  } as ViewStyle,

  PriceText: {
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 28,
  },

})
