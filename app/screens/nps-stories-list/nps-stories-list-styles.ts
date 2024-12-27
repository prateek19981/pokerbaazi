import { colors } from '@theme'
import { TextStyle, StyleSheet, ViewStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: colors.palette.shadowColor,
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
    justifyContent: 'center',
  } as ViewStyle,

  ListContainer: {
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    width: Device.windowWidth,
  },

  DescriptionContainer: {
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 12
  } as ViewStyle,

  DescriptionStyle: {
    color: colors.palette.grayBE,
    fontSize: 12,
    lineHeight: 18,
    paddingHorizontal: 16,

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
    alignItems: 'center',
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
    color: colors.palette.white,
  },

  ListContentContainer: {
    paddingBottom: Device.windowHeight * 0.1,
    borderTopWidth: 1,
    borderColor: colors.palette.graybluish57,
  } as ViewStyle,
})
