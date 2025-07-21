import { ViewStyle, StyleSheet, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { MY_TICKETS_MAX_BAR_HEIGHT, MY_TICKETS_TOP_PADDING, MY_TICKETS_PADDING_RATIO } from '@constants'

const Z_INDEX_FILTER_SEARCH = 2
const IMAGE_SIZE = 16

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  MarginTop: {
    marginTop: MY_TICKETS_MAX_BAR_HEIGHT
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8
  } as ViewStyle,

  TicketImage: {
    width: IMAGE_SIZE * 7,
    height: IMAGE_SIZE * 7
  } as ImageStyle,

  ShimmerPlaceholderContainer: {
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 20
  } as ViewStyle,

  FilterAndSearch: {
    position: 'absolute',
    top: MY_TICKETS_MAX_BAR_HEIGHT + 24,
    paddingTop: MY_TICKETS_PADDING_RATIO * 2,
    paddingBottom: MY_TICKETS_PADDING_RATIO / 2,
    zIndex: Z_INDEX_FILTER_SEARCH,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  Separator: {
    height: 14
  } as ViewStyle,

  List: {
    margin: 14,
    flexGrow: 1,
    paddingBottom: 48,
    paddingTop: MY_TICKETS_MAX_BAR_HEIGHT + MY_TICKETS_TOP_PADDING
  } as ViewStyle,

  ListContainer: {
    flex: 1
  } as ViewStyle,

  EmptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NoResults: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: colors.palette.grey5B5
  } as TextStyle

})
