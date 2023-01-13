import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const MENU_ITEM_HEIGHT = 48
const MODAL_BORDER_RADIUS = 46
const MODAL_HEIGHT = 360
const MODAL_MARGIN_HORIZONTAL = 8
const MODAL_MARGIN_BOTTOM = 16
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - (2 * MODAL_MARGIN_HORIZONTAL)

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Flex: {
    flex: 1
  },
  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,
  ItemLeftHeaderContainer: {
    height: 55,
  } as ViewStyle,

  ItemCenterHeaderContainer: {
    height: 45,
  } as ViewStyle,

  EnableFilterButton: {
    borderRadius: 8,
    backgroundColor: colors.palette.greyF2,
    borderColor: colors.palette.grey70,
    borderWidth: 1,
    marginHorizontal: 8,
  } as ViewStyle,

  EnabledTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
    marginHorizontal: 4,
    lineHeight: 14,
    marginVertical: -2.7,
  } as TextStyle,

  IconContainer: {
    width: 12 + 6,
  } as ViewStyle,

  TableRoundButton: {
    marginRight: 6,
  } as ViewStyle,

  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
    justifyContent: 'space-around'
  } as ViewStyle,

  SortAndFilter: {
    height: 31,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  } as ViewStyle,

  SortAndFilterTitle: {
    fontSize: 16,
    color: colors.palette.black24,
    fontFamily: fonts.medium,
  } as TextStyle,

  Container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingBottom: 10,
    borderRadius: MODAL_BORDER_RADIUS,
    height: MODAL_HEIGHT,
    width: MODAL_WIDTH,
    marginBottom: MODAL_MARGIN_BOTTOM,
  } as ViewStyle,

  IconBack: {
    height: 32,
    width: 32,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: isDark ? colors.headerColor : colors.palette.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 0,
    maxHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.grey21 : colors.palette.greyE2,
  } as ViewStyle,

  BackDropContainer: {
    flex: 5,
  } as ViewStyle,

  CloseButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 15,
  } as ViewStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  CheckboxFilterContainer: {
    flex: 1,
    marginTop: 14,
  } as ViewStyle,

  BuyInFilterContainer: {
    flex: 1,
    marginLeft: 16,
    marginTop: 28,
  } as ViewStyle,

  FilterCategory: {
    flexDirection: 'row',
    flex: 1,
  } as ViewStyle,

  FilterCategoryValuesContainer: {
    position: 'absolute',
    left: 4,
    width: '42.5%',
    height: 48,
    backgroundColor: colors.palette.redAE,
  } as ViewStyle,

  FilterCategoryIndicator: {
    position: 'absolute',
    borderLeftColor: isDark ? colors.palette.white : colors.palette.blue04,
    borderLeftWidth: 4,
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blue2SK,
    height: MENU_ITEM_HEIGHT,
    left: 0,
    top: 0,
    width: '100%',
  } as ViewStyle,

  Filter: {
    padding: 8,
    height: MENU_ITEM_HEIGHT,
    justifyContent: 'center',
  } as ViewStyle,

  FilterChecked: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  FilterOptions: {
    flex: 3,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FilterTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
    marginHorizontal: 5,
  } as TextStyle,

  FilterTitleUnchecked: {
    color: colors.palette.grey70,
  } as TextStyle,

  SelectedFilterValue: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyCC : colors.palette.blue04,
    marginHorizontal: 5,
  } as TextStyle,

  ApplyFilter: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    lineHeight: 42,
  } as TextStyle,

  FilterResetButton: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  FilterResetButtonContainer: {
    marginHorizontal: 16,
  } as ViewStyle,

  ApplyChangesButtonContainer: {
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginTop: 16,
    width: 200,
    height: 50,
  } as ViewStyle,

  FilterOptionsTab: {
    flex: 4,
    borderLeftWidth: 1,
    borderColor: isDark ? colors.palette.grey21 : colors.palette.grey9E,
  } as ViewStyle,

  ModalButtonContainer: {
    flexDirection: 'row',
    height: 60,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: isDark ? colors.palette.grey21 : colors.palette.greyE2,
    marginTop: 4,
  } as ViewStyle,

  SelectionTitle: {
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70
  } as TextStyle,

  SelectionTitleChecked: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black00
  } as TextStyle,

  SelectionContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    height: 50,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  UncheckedIcon: {
    height: 16,
    width: 16,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
  } as ViewStyle,

  PlayersFilterContainer: ({
    marginVertical: 11,
  } as unknown) as ViewStyle,

  PlayersTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.black27,
    fontSize: 14,
  } as TextStyle,

  RadioGroupContainer: {
    marginTop: 14,
  } as ViewStyle,

  RadioButtonTitleSelected: {
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
  } as TextStyle,

  RadioButtonUncheckedIcon: {
    borderRadius: 360,
    height: 10,
    width: 10,
    borderWidth: 1,
    borderColor: colors.palette.black27,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    lineHeight: 16,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    justifyContent: 'center',
    marginRight: 16,
  } as ViewStyle,

  UnCheckedIcon: {
    height: 15,
    width: 15,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
  } as ViewStyle,

  ClearAllButton: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,

  BuyInValuesContainer: {
    height: 100,
  } as ViewStyle,

  BuyInTitle: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.grey70,
  } as TextStyle,

  BuyInRange: {
    fontSize: 20,
    color: colors.palette.black24,
    fontFamily: fonts.medium,
    marginTop: 10,
  } as TextStyle,

  BuyInLabel: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.grey70,
  } as TextStyle,

  SliderContainer: {
    flexDirection: 'row',
    flex: 5,
    marginBottom: 15,
  } as ViewStyle,

  SliderContentContainer: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  Slider: {
    height: '100%',
  },
  EmptyContainer: {
    flex: 0.5,
  } as ViewStyle,

  BuyInLabelContainer: {
    justifyContent: 'space-between',
    flex: 0.8,
  } as ViewStyle,
})
