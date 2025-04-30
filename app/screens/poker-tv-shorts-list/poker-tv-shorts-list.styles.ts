import { palette, fonts } from '@theme'
import { TextStyle, StyleSheet, ViewStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  FlatlistStyle: {
    flex: 1
  },

  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: palette.black0F
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: palette.black00
  } as ViewStyle,

  FiltersScrollContainer: {
    minHeight: 24,
    width: '100%',
    marginTop: 12
  } as ViewStyle,

  FiltersContentContainer: {
    paddingHorizontal: 16
  } as ViewStyle,

  SingleFilterContainer: {
    paddingHorizontal: 12,
    padding: 5,
    marginRight: 8,
    borderColor: palette.grey646,
    backgroundColor: palette.transparent,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ListContainer: {
    flex: 1,
    width: Device.windowWidth
  },

  ColumnWrapperStyle: {
    flex: 1,
    width: Device.windowWidth,
    gap: 16 * WIDTH_SCALE
  },
  FullScreenFlex: { flex: 1 },
  ListContainerTop: {
    flex: 1,
    width: Device.windowWidth
  },

  DescriptionContainer: {
    width: Device.screenWidth,
    backgroundColor: palette.black0F,
    paddingVertical: 16
  } as ViewStyle,

  Margin: {
    marginTop: 16
  },

  ParentListContainer: { flex: 1 },

  DescriptionTextContainer: {
    padding: 12,
    width: Device.screenWidth - 32,
    alignSelf: 'center',
    borderRadius: 16,
    backgroundColor: palette.white004
  } as ViewStyle,

  DescriptionStyle: {
    color: palette.greyA6A,
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  Line: {
    backgroundColor: palette.blue1D2,
    height: 1,
    width: '100%'
  } as ViewStyle,

  VideoList: {
    width: '100%',
    flex: 1
  } as ViewStyle,

  ItemContainer: {
    alignItems: 'center'
  } as ViewStyle,

  TranslateIcon: {
    height: 24,
    width: 24
  } as ImageStyle,

  TranslateContainer: {
    height: 24,
    borderRadius: 4,
    paddingHorizontal: 4,
    backgroundColor: palette.black00,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Loader: {
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HeaderTitle: {
    color: palette.white,
    fontSize: 16
  } as TextStyle,

  Triangle: {
    marginTop: 6,
    marginLeft: 3,
    borderWidth: 5,
    borderLeftColor: palette.transparent,
    borderRightColor: palette.transparent,
    borderBottomColor: palette.transparent,
    borderTopColor: palette.white
  } as ViewStyle,

  ReadMoreStyle: {
    color: palette.white
  },

  ListContentContainer: {
    paddingBottom: Device.windowHeight * 0.05,
    paddingHorizontal: 16,
    gap: 16 * WIDTH_SCALE
  } as ViewStyle,

  ListPaddingTop: {
    paddingTop: 16
  }
})
