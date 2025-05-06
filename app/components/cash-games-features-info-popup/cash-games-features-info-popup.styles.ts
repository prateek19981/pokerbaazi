import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts, pokerTableLightColors } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../screens/poker-tables/poker-modals/constants'

export const styles = StyleSheet.create({
  ParentContainer: {
    flex: 1,
    maxHeight: 540
  } as ViewStyle,

  Container: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: Device.insetBottom || 16,
    borderRadius: 16,
    flex: 1,
    backgroundColor: pokerTableLightColors.sideDrawerContentBackgroundColorV2,
    overflow: 'hidden'
  } as ViewStyle,

  ContentContainer: {
    paddingBottom: 16
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 16
  } as ViewStyle,

  StatsHeader: {
    textAlign: 'center',
    color: pokerTableLightColors.sideDrawerHeaderTextColorV2,
    fontSize: 18,
    marginRight: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoContainerSeparator: {
    borderBottomWidth: 0.8,
    marginHorizontal: 20,
    borderBottomColor: pokerTableLightColors.sideDrawerSeparatorColorV2
  } as ViewStyle,

  InfoContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: colors.palette.transparent,
    borderRadius: 16
  } as ViewStyle,

  BottomSheetHandleIndicatorStyle: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: pokerTableLightColors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  BottomSheetContainerStyle: {
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL
  } as ViewStyle,

  FeatureIconContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.greyE8E7,
    height: 58,
    width: 58,
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  FeatureIcon: {
    height: 38,
    width: 38
  } as ImageStyle,

  FeatureContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -50,
    gap: 26
  } as ViewStyle,

  SubFeatureIcon: {
    height: 24,
    width: 24
  } as ImageStyle,

  FeatureContentContainer: {
    flex: 1,
    marginLeft: 12
  } as ViewStyle,

  FeatureContentsContainer: {
    flex: 1,
    marginLeft: 12,
    gap: 16
  } as ViewStyle,

  FeatureTitle: {
    color: pokerTableLightColors.sideDrawerHeaderTextColorV2,
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginBottom: 6
  } as TextStyle,

  SubFeatureTitle: {
    marginBottom: 0,
    color: pokerTableLightColors.sideDrawerSecondaryContentTextColorV2
  } as TextStyle,

  FeatureContent: {
    color: pokerTableLightColors.sideDrawerSecondaryContentTextColorV2,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle
})
