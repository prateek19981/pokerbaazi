import { fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../../screens/poker-tables/poker-modals/constants'
import { EMOJI_WIDTH_HEIGHT } from '../../../screens/poker-tables/poker-modals/poker-modal-user-info/components/emojis/emojis.styles'

export const aicGameComponentMakeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ParentContainer: {
    flex: 1
  } as ViewStyle,

  ParentContentContainer: {
    paddingBottom: Device.insetBottom || 16
  } as ViewStyle,

  AICInfoPopupBackground: {
    height: 140,
    width: 140,
    right: 0,
    top: -14,
    position: 'absolute'
  } as ImageStyle,

  BenefitsPopupBackground: {
    height: 160,
    width: 160
  } as ImageStyle,

  BenefitsHeaderContainer: {
    margin: 16,
    gap: 6
  } as ViewStyle,

  BenefitsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4
  } as ViewStyle,

  PowerUpInfoIcon: {
    width: 40,
    height: 40
  } as ImageStyle,

  PowerUpHeader: {
    textAlign: 'center',
    color: colors.sideDrawerHeaderTextColorV2,
    fontSize: 18,
    fontFamily: fonts.semibold
  } as TextStyle,

  BenefitsSubHeader: {
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: isDark ? colors.palette.grey909 : colors.palette.grey90
  } as TextStyle,

  PopUpContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    overflow: 'hidden',
    gap: 4
  } as ViewStyle,

  BenefitsDescriptionContainer: {
    paddingVertical: 24,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 158
  } as ViewStyle,

  BenefitsHeadingContainer: {
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BenefitsIcons: {
    height: 32,
    width: 32
  } as ImageStyle,

  BenefitsHeading: {
    color: colors.palette.yellowB5,
    fontSize: 16,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  } as TextStyle,

  BenefitsDescription: {
    textAlign: 'center',
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 12,
    marginTop: 6,
    marginHorizontal: 8
  } as TextStyle,

  BenefitsPowerUpBackground: {
    bottom: -20,
    right: -20,
    height: 140,
    width: 300,
    position: 'absolute'
  } as ImageStyle,

  BenefitsExperienceBackground: {
    bottom: 0,
    left: 0,
    width: 220,
    height: 240,
    position: 'absolute'
  } as ImageStyle,

  ExperiencesContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: -10
  } as ViewStyle,

  ExperienceContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.blue212,
    height: 100,
    width: 90,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  ExperienceAvatar: {
    height: 72,
    width: 72
  } as ImageStyle,

  ExperienceEmoji: {
    height: 80,
    width: 80
  } as ImageStyle,

  PowerUpDescription: {
    color: colors.sideDrawerHeaderTextColorV2,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    gap: 8
  } as ViewStyle,

  InfoIcon: {
    height: 36,
    width: 36
  } as ImageStyle,

  AicInfoIcon: {
    marginRight: -8
  } as ImageStyle,

  PremiumEmojiContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1
  } as ViewStyle,

  PremiumThemeContainer: {
    bottom: '24%'
  } as ViewStyle,

  AICPremiumIcon: {
    width: Device.horizontalScale(96),
    height: Device.horizontalScale(96)
  } as ImageStyle,

  AICPremiumThemeIcon: {
    top: Device.horizontalScale(6)
  } as ImageStyle,

  AICLockedIcon: {
    position: 'absolute',
    width: Device.horizontalScale(20),
    height: Device.horizontalScale(20),
    bottom: Device.horizontalScale(6),
    right: Device.horizontalScale(8)
  } as ImageStyle,

  AvatarLockedIcon: {
    bottom: Device.horizontalScale(4),
    right: Device.horizontalScale(6)
  } as ImageStyle,

  ThemeLockedIcon: {
    bottom: Device.horizontalScale(2),
    right: Device.horizontalScale(4)
  } as ImageStyle,

  AICPremiumMemberIcon: {
    position: 'absolute',
    width: Device.horizontalScale(80),
    height: Device.horizontalScale(80),
    bottom: -EMOJI_WIDTH_HEIGHT / 3 + Device.horizontalScale(4),
    right: -EMOJI_WIDTH_HEIGHT / 3 + Device.horizontalScale(6),
    zIndex: 1
  } as ImageStyle,

  ThemePremiumMemberIcon: {
    bottom: Device.horizontalScale(4),
    right: -EMOJI_WIDTH_HEIGHT / 3 + Device.horizontalScale(4)
  } as ImageStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  BottomSheetContainerStyle: {
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL
  } as ViewStyle
})
