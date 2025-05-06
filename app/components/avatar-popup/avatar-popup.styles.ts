import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../screens/poker-tables/poker-modals/constants'

export const AVATAR_BASE_RADIUS = 80
export const AVATAR_MARGIN = 16

const FOOTER_PADDING_BOTTOM = Device.insetBottom || 12
const FOOTER_PADDING_TOP = 20
const FOOTER_HEIGHT = 50
const TOTAL_FOOTER_HEIGHT = FOOTER_HEIGHT + FOOTER_PADDING_BOTTOM + FOOTER_PADDING_TOP

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  // Bottom Sheet Styles
  BottomSheetHandleIndicatorStyle: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  BottomSheetContainerStyle: {
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL
  } as ViewStyle,

  ParentContainer: {
    flex: 1
  } as ViewStyle,

  ListHeaderContainer: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  },

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 16
  } as ViewStyle,

  StatsHeader: {
    textAlign: 'center',
    color: colors.sideDrawerHeaderTextColorV2,
    fontSize: 18,
    marginRight: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  SelectedAvatar: {
    width: 124,
    height: 124,
    marginTop: 20,
    marginBottom: 20,
    overflow: 'hidden',
    borderRadius: 60,
    alignSelf: 'center'
  } as ImageStyle,

  ListContainer: {
    marginBottom: TOTAL_FOOTER_HEIGHT,
    maxWidth: POPUP_WIDTH
  } as ViewStyle,

  ListContentContainer: {
    overflow: 'hidden'
  } as ViewStyle,

  SelectedCategoryContainer: {
    width: '100%',
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  CategoryNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12
  } as ViewStyle,

  CategoryImage: {
    height: 20,
    width: 20,
    marginRight: 4
  } as ImageStyle,

  CategoryName: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    textTransform: 'uppercase',
    color: isDark ? colors.palette.grey676 : colors.sideDrawerContentTextColorV2
  } as TextStyle,

  AvatarListContainer: {

  } as ViewStyle,

  AvatarListContentContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: AVATAR_MARGIN
  } as ViewStyle,

  GradientLine: {
    height: 1,
    marginHorizontal: 12,
    flex: 1
  } as ViewStyle,

  AvatarContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AvatarImage: {
    width: AVATAR_BASE_RADIUS,
    height: AVATAR_BASE_RADIUS
  } as ImageStyle,

  Overlay: {
    position: 'absolute',
    alignSelf: 'center',
    width: AVATAR_BASE_RADIUS,
    height: AVATAR_BASE_RADIUS,
    borderColor: isDark ? colors.palette.white : colors.palette.orange,
    borderWidth: 4,
    zIndex: 1,
    opacity: 1,
    borderRadius: AVATAR_BASE_RADIUS / 2,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  OverlayIconContainer: {
    backgroundColor: isDark ? colors.palette.white : colors.palette.orange,
    position: 'absolute',
    top: 0,
    right: 0,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.black00,
    height: 20,
    width: 20,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: TOTAL_FOOTER_HEIGHT,
    paddingBottom: FOOTER_PADDING_BOTTOM,
    paddingTop: FOOTER_PADDING_TOP,
    paddingHorizontal: 16,
    width: Device.screenWidth,
    alignItems: 'center',
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  ButtonContainer: {
    width: '100%',
    marginHorizontal: 16,
    height: '100%',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.green04
  } as ViewStyle,

  DisabledButtonContainer: {
    backgroundColor: colors.palette.green04,
    opacity: 0.4
  } as ViewStyle,

  ButtonText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle
})
