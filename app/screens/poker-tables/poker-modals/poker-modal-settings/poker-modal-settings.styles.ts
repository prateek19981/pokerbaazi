import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../constants'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    maxHeight: '90%',
    bottom: 0,
    alignSelf: 'center',
  },
  ScrollViewContainer: {
    marginBottom: 120,
  },
  Container: {
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  HeaderContainer: {
    flexDirection: 'row',
    paddingVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue11,
  },
  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    marginLeft: 8,
  },
  ModalStyle: {
    zIndex: Z_INDEX_MODALS.SETTING
  },
  ContentContainer: {
    borderTopColor: colors.palette.white15,
    borderTopWidth: 1,
    paddingTop: 24,
    paddingHorizontal: 16,
  },
  BottomContentContainer: {
    paddingBottom: 24,
  },
  BuyInPreferencesTitle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    paddingTop: 24,
    paddingVertical: 11,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.black17,
  },
  BuyInContainer: {
    backgroundColor: colors.palette.black17,
    paddingBottom: 11,
  },
  BuyInPreferenceContainer: {
    paddingVertical: 11,
  },
  BuyInPreferenceSelected: {
    backgroundColor: colors.palette.black11,
  },
  AutoTopupContainer: {
    borderTopWidth: 1,
    borderTopColor: colors.palette.white15,
  },
  BuyInItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  SettingsIconTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  SettingsTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },
  InfoView: {
    backgroundColor: colors.palette.black00,
    padding: 5,
    paddingHorizontal: 5,
    paddingVertical: 5,
    maxWidth: 225,
    height: 'auto'
  } as ViewStyle,
  InfoText: {
    color: colors.palette.white,
    fontSize: 10,
    fontWeight: fonts.regular,
  } as TextStyle,
  BuyInPreferenceInfoIcon: {
    height: 16,
    width: 16,
    marginLeft: 8,
  },
  CheckboxBorder: {
    marginVertical: 16,
    marginHorizontal: 16,
    height: 1,
    backgroundColor: colors.palette.white,
    opacity: 0.2,
  },
  CheckContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    marginLeft: 0,
    padding: 0,
    paddingHorizontal: 16,
  },
  CheckTextStyle: {
    color: colors.palette.white,
    fontFamily: 'Fira Sans',
    fontWeight: '400',
    fontSize: 12,
  },
  SeparatorText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
  },
  FooterContainer: {
    paddingTop: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  FooterSecondContainer: {
    paddingTop: 5,
  },
  PreFlopText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
  },
  SliderButtonsContainer: {
    flexDirection: 'row',
  },
  ButtonContainer: {
    borderWidth: 0.5,
    borderColor: colors.palette.blue100,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  SwitchStyle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  ButtonText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.greyBDB,
  },
  SliderContainer: {
    justifyContent: 'center',
    width: Device.screenWidth,
    alignSelf: 'center',
  },
  DefaultBuyInSlider: {
    height: 84.5,
  },
  AutoTopUpSlider: {
    height: 112.5,
  },
  OtherSettingsText: {
    fontSize: 14,
    color: colors.palette.grey909,
    fontFamily: fonts.regular,
    marginBottom: 8,
  },
  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 11,
  },
  ItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  ItemDesc: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    marginVertical: -8,
    fontSize: 10,
  } as TextStyle,
  BuyInDesc: {
    marginVertical: 4,
    paddingHorizontal: 16,
  } as TextStyle,
  BorderActiveColor: {
    borderColor: colors.palette.blue,
  },
  BorderInActiveColor: {
    borderColor: colors.palette.grey,
  },
  BettingOptionsDisabledContainer: {
    display: 'none',
    backgroundColor: colors.palette.black75,
    height: 222,
    width: POPUP_WIDTH,
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BettingOptionsDisabledText: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,
})
