import { colors } from '@theme'
import { TextStyle, StyleSheet, ViewStyle, ImageStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  FiltersScrollContainer: {
    minHeight: 24,
    width: '100%',
    marginTop: 12,
  } as ViewStyle,

  FiltersContentContainer: {
    paddingHorizontal: 16,
  } as ViewStyle,

  SingleFilterContainer: {
    paddingHorizontal: 12,
    padding: 5,
    marginRight: 8,
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Filter: {
    color: colors.palette.grey646,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  SingleFilterSelectedContainer: {
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FilterSelected: {
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  DescriptionContainer: {
    width: '100%',
    paddingTop: 16,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  } as ViewStyle,

  DescriptionStyle: {
    color: colors.palette.grayBD,
    fontSize: 12,
  } as TextStyle,

  Line: {
    backgroundColor: colors.palette.blue1D2,
    height: 1,
    width: '100%',
  } as ViewStyle,

  VideoList: {
    width: '100%',
    flex: 1,
  } as ViewStyle,

  ItemContainer: {
    alignItems: 'center',
  } as ViewStyle,

  TranslateIcon: {
    height: 24,
    width: 24,
  } as ImageStyle,

  TranslateContainer: {
    height: 24,
    borderRadius: 4,
    paddingHorizontal: 4,
    backgroundColor: colors.palette.black00,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  Loader: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HeaderTitle: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  Triangle: {
    marginTop: 6,
    marginLeft: 3,
    borderWidth: 5,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.transparent,
    borderTopColor: colors.palette.white,
  } as ViewStyle,

  ReadMoreStyle: {
    color: colors.palette.white
  },

  ListContentContainer: {
    paddingBottom: 50,
  } as ViewStyle,
})
