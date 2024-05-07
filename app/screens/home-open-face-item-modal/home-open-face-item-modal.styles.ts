import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  AlignSelf: {
    alignSelf: 'flex-end',
  },

  Wrapper: {
    flex: 1,
    backgroundColor: colors.palette.green22,
  } as ViewStyle,

  Container: {
    flex: 1,
    height: '100%',
    width: '100%',
    margin: 0,
    backgroundColor: colors.screenBackgroundColorHigh,
    zIndex: 3,
  } as ViewStyle,

  HeaderCenter: {
    justifyContent: 'center'
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    height: '100%',
    backgroundColor: isDark ? colors.palette.black42 : colors.palette.white,
  } as ViewStyle,

  ModalCustom: {
    backgroundColor: colors.palette.transparent,
    zIndex: 3,
  } as ViewStyle,

  TablesTextContainer: {
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Gradient: {
    height: 20,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  FooterContainer: {
    height: Device.isIphoneX ? 100 : 80,
  } as ViewStyle,

  FlatListContainer: {
    paddingBottom: 4,
    paddingTop: 5,
  } as ViewStyle,

  FlatListContainerHeight: {
    height: '100%',
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
    marginHorizontal: 15,
    textAlign: 'center',
  } as TextStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  // ------- Header Styles --------- //
  GameVariantBadge: {
    minWidth: 64,
    height: 20,
    position: 'absolute',
    left: 30,
    top: -8,
    borderRadius: 2,
    overflow: 'hidden',
  } as ViewStyle,

  ModalHeader: {
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blue2SK,
    alignItems: 'center',
  } as ViewStyle,

  ModalHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
    paddingHorizontal: 16,
    width: '100%',
    alignItems: 'center',
    maxWidth: 400,
  } as ViewStyle,

  ModalHeaderContainerNewGame: {
    marginTop: 10,
    marginBottom: 10,
  } as ViewStyle,

  GameVariantGradient: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  ModalHeaderContent: {
    justifyContent: 'center',
  } as ViewStyle,

  ModalHeaderContentValues: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  } as ViewStyle,

  GameVariantContent: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 19,
    textAlign: 'center',
  } as TextStyle,

  Content1: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Content2: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Content3: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 16,
  } as ViewStyle,

  ContentIconSvg: {
    right: 2,
    width: 14,
    height: 14,
  } as ImageStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    marginLeft: 3,
  } as TextStyle,
  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,
  ItemLeftHeaderContainer: {
    height: 55,
  } as ViewStyle,

  RightComponent: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  },

  CenterComponent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    alignContent: 'center',
  } as ViewStyle,

  CenterComponentText: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  RITBadge: {
    width: 46,
    height: 20,
    marginLeft: 8,
    paddingVertical: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black46 : colors.palette.greyCC,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.whiteEA,
  } as ViewStyle,

  ItemCenterHeaderContainer: {
    height: 45,
  } as ViewStyle,

  // -------- Filter buttons Styles ----------//

  FilterButtonContainer: {
    width: '100%',
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 12,
    paddingLeft: 16,
    alignSelf: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonContainer: {
    justifyContent: 'center',
    marginHorizontal: 4,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonBackgroundColor,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    backgroundColor: colors.filterActiveBorderColor,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.filterActiveBorderColor,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.filterInactiveTextColor,
    lineHeight: 22,
    fontSize: 12,
    marginVertical: 2,
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.filterActiveTextColor,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3,
  },

  // ---------- FlatList Styles ---------//

  ListHeaderComponent: {
    height: 5,
    // borderBottomWidth: 3,
    // borderColor: colors.palette.greyA2,
  } as ViewStyle,

  // ---------- FlatListCard Styles -------- //

  MinBuyinIcon: {
    marginRight: 4,
  } as ImageStyle,

  HitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  } as ViewStyle,

  StraddleText: {
    textAlign: 'center',
    fontSize: 16,
  } as TextStyle,

  LowerStrip: {
    height: 3,
    width: 7,
    backgroundColor: colors.palette.red0F,
    position: 'absolute',
    bottom: -1,
    left: 0.25,
    transform: [{ rotate: '13deg' }],
  } as ViewStyle,

  ContentItemContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: 60,
  } as ViewStyle,

  ContentValueContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  ContentValue: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black22,
  } as TextStyle,

  ContentLabel: {
    marginTop: 6,
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
  } as TextStyle,

})
