import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const MAIN_BANNER_WIDTH_ASPECT_RATIO = 375 / 150
const MAIN_BANNER_WIDTH = Device.screenWidth
const MAIN_BANNER_HEIGHT = MAIN_BANNER_WIDTH / MAIN_BANNER_WIDTH_ASPECT_RATIO

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  ListContainer: {
    paddingBottom: 70
  } as ViewStyle,

  ScreenHeader: {
    backgroundColor: colors.palette.transparent,
    opacity: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  } as ViewStyle,

  MainBanner: {
    resizeMode: 'contain',
    height: MAIN_BANNER_HEIGHT,
    width: MAIN_BANNER_WIDTH,
  } as ImageStyle,

  FilterButtonsView: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 16
  },

  SectionHeaderView: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
    marginLeft: 10,
  },

  SectionHeaderText: {
    marginLeft: 10,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey50,
  },
})
