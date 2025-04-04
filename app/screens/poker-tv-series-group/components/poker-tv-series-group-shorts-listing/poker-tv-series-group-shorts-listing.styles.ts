import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, palette } from '@theme'
import { Device } from '@utils'
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  MinHeightContainer: {
    minHeight: 300
  },
  ViewMoreCentered: {
    alignItems: 'center',
    width: '100%'
  },
  ShortsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    rowGap: 16,
    columnGap: 16
  },
  DescriptionContainer: {
    width: Device.screenWidth,
    backgroundColor: palette.black0F,
    paddingVertical: 16
  } as ViewStyle,
  ExtraMargin: {
    marginTop: 40
  },
  Margin: {
    marginTop: 16
  },
  DescriptionTextContainer: {
    padding: 12,
    marginBottom: 0,
    width: Device.screenWidth - 32,
    alignSelf: 'center',
    borderRadius: 16,
    backgroundColor: palette.white004
  } as ViewStyle,

  DescriptionStyle: {
    color: palette.grayBE,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,
  ReadMoreStyle: {
    color: colors.palette.white
  },
  FullScreenFlex: {
    flex: 1
  },
  ListContainer: {
    flex: 1
  },
  CardContainer: {
    borderBottomWidth: 1,
    borderBottomColor: palette.black212F,
    marginHorizontal: 16
  },
  Container: {
    flex: 1,
    width: '100%',
    backgroundColor: palette.black0F
  } as ViewStyle,
  ListContentContainer: {
    paddingBottom: Device.windowHeight * 0.05
  } as ViewStyle,
  ListPaddingTop: {
    paddingTop: 0
  },
  ListPaddingTopOffeset: {
    marginTop: -16
  },
  HeaderContainerStyle: {
    backgroundColor: palette.black00
  } as ViewStyle,
  VideoList: {
    width: '100%',
    flex: 1
  } as ViewStyle,
  ItemContainer: {
    alignItems: 'center'
  } as ViewStyle,

  ViewMoreContainer: {
    backgroundColor: palette.whiteF14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    height: 32,
    borderRadius: 32,
    overflow: 'hidden'
  },
  ViewMoreText: { fontSize: 12, color: palette.white },
  GradientContainer: { height: 114, width: '100%', alignItems: 'center', justifyContent: 'flex-end', position: 'absolute', top: -114 },

  FlatlistStyle: {
    flex: 1,
    paddingVertical: 16
  },

  ColumnWrapperStyle: {
    flex: 1,
    width: Device.windowWidth,
    gap: 16 * WIDTH_SCALE,
    justifyContent: 'center'
  },
  ContentContainerShorts: {
    gap: 16 * WIDTH_SCALE
  }
})
