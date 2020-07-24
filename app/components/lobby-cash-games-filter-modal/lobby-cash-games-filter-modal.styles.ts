import { TextStyle, StyleSheet, ViewStyle } from 'react-native'
import { palette } from '../../theme/palette'

export const lobbyCashGamesFilterModalStyles = StyleSheet.create({
  EnableFilterButton: {
    borderRadius: 8,
    backgroundColor: palette.grey_F2,
    borderColor: palette.grey_70,
    borderWidth: 1,
    marginHorizontal: 8,
  } as ViewStyle,

  EnabledTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: palette.grey_70,
    marginHorizontal: 4,
    lineHeight: 14,
    marginVertical: -2.7,
  } as TextStyle,

  IconContainer: {
    width: 12 + 6,
  } as ViewStyle,

  Icon: {
    marginRight: 6,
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
    color: palette.black_24,
    fontWeight: '600',
  } as TextStyle,

  ModalStyle: {
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  ModalContainer: {
    height: '80%',
    backgroundColor: palette.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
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
    backgroundColor: palette.grey_9D,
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
    borderTopWidth: 1,
    borderColor: palette.grey_9E,
    flex: 1,
  } as ViewStyle,

  FilterCategoryValuesContainer: {
    position: 'absolute',
    left: 4,
    width: '42.5%',
    height: 48,
    backgroundColor: palette.red_AE,
  } as ViewStyle,

  FilterCategoryIndicator: {
    position: 'absolute',
    borderLeftColor: palette.blue_04,
    borderLeftWidth: 4,
    backgroundColor: palette.white,
    height: 48,
    left: 0,
    top: 0,
    width: '100%',
  } as ViewStyle,

  Filter: {
    padding: 8,
    height: 48,
    justifyContent: 'center',
  } as ViewStyle,

  FilterChecked: {
    backgroundColor: palette.white,
  } as ViewStyle,

  FilterOptions: {
    flex: 3,
    backgroundColor: palette.grey_FA,
  } as ViewStyle,

  FilterTitle: {
    fontSize: 12,
    color: palette.grey_70,
    marginHorizontal: 5,
  } as TextStyle,
  FilterTitleUnchecked: {
    color: palette.grey_70,
  } as TextStyle,

  SelectedFilterValue: {
    fontSize: 10,
    color: palette.blue_04,
    marginHorizontal: 5,
  } as TextStyle,

  ApplyFilter: {
    fontSize: 14,
    color: palette.white,
    fontWeight: '600',
    lineHeight: 42,
  } as TextStyle,

  FilterResetButton: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  FilterResetButtonContainer: {
    marginHorizontal: 16,
  } as ViewStyle,

  ApplyButton: {
    flex: 1,
    marginRight: 16,
  } as ViewStyle,

  ApplyChangesButtonContainer: {
    backgroundColor: palette.blue_04,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  } as ViewStyle,

  FilterOptionsTab: {
    flex: 4,
    borderLeftWidth: 1,
    borderColor: palette.grey_9E,
  } as ViewStyle,

  ModalButtonContainer: {
    flexDirection: 'row',
    height: 60,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: palette.grey_9E,
  } as ViewStyle,

  SelectionTitle: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    paddingLeft: 16,
    flex: 1,
  } as TextStyle,

  SelectionContainer: {
    flexDirection: 'row',
    paddingLeft: 16,
    paddingVertical: 14,
    alignItems: 'center',
  } as ViewStyle,

  UncheckedIcon: {
    height: 16,
    width: 16,
    borderWidth: 1,
    borderColor: palette.blue_04,
  } as ViewStyle,

  PlayersFilterContainer: ({
    marginVertical: 11,
  } as unknown) as ViewStyle,

  PlayersTitle: {
    color: palette.black_27,
    fontSize: 14,
  } as TextStyle,

  RadioGroupContainer: {
    marginTop: 14,
  } as ViewStyle,

  RadioButtonTitleSelected: {
    color: palette.grey_70,
  } as TextStyle,

  RadioButtonUncheckedIcon: {
    borderRadius: 360,
    height: 10,
    width: 10,
    borderWidth: 1,
    borderColor: palette.black_27,
  } as ViewStyle,

  ButtonTitle: {
    color: palette.grey_9E,
    lineHeight: 16,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: palette.grey_9E,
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
    borderColor: palette.blue_04,
  } as ViewStyle,

  ClearAllButton: {
    color: palette.blue_04,
    fontSize: 12,
  } as TextStyle,

  BuyInValuesContainer: {
    height: 100,
  } as ViewStyle,

  BuyInTitle: {
    fontSize: 13,
    color: palette.grey_70,
  } as TextStyle,

  BuyInRange: {
    fontSize: 20,
    color: palette.black_24,
    fontWeight: '600',
    marginTop: 10,
  } as TextStyle,

  BuyInLabel: {
    fontSize: 11,
    color: palette.grey_70,
  } as TextStyle,

  SliderContainer: {
    flexDirection: 'row',
    flex: 5,
    marginBottom: 15,
  } as ViewStyle,

  SliderContentContainer: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  Slider: {
    width: '30%',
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
