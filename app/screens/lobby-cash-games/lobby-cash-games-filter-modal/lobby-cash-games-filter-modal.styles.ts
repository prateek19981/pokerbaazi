// import { TextStyle, StyleSheet, ViewStyle } from 'react-native'
// import { color } from '../../../theme'
//
// export const lobbyCashGamesFilterModalStyles = StyleSheet.create({
//   EnableFilterButton: {
//     borderRadius: 8,
//     backgroundColor: '#F2F2F2',
//     borderColor: '#707070',
//     borderWidth: 1,
//     marginHorizontal: 8,
//   } as ViewStyle,
//
//   EnabledTitle: {
//     fontSize: 12,
//     fontFamily: 'FiraSans-Medium',
//     color: '#707070',
//     marginHorizontal: 4,
//     lineHeight: 14,
//     marginVertical: -2.7,
//   } as TextStyle,
//
//   Icon: {
//     marginRight: 6,
//   } as ViewStyle,
//
//   IconContainer: {
//     width: 12 + 6,
//   } as ViewStyle,
//
//   SortAndFilter: {
//     // flex: 1,
//     height: 31,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginVertical: 10,
//     // marginTop: 16,
//     marginHorizontal: 20,
//     // marginBottom: 5,
//   } as ViewStyle,
//
//   SortAndFilterTitle: {
//     fontSize: 16,
//     color: '#242424',
//     fontFamily: 'FiraSans-Medium',
//   } as TextStyle,
//
//   ModalStyle: {
//     flex: 1,
//     /* flexDirection: 'column',
//     justifyContent: 'flex-end',
//     // justifyContent: 'center',
//     margin: 0,
//     bottom: 0, */
//     backgroundColor: '#FFFFFF',
//
//     borderTopLeftRadius: 32,
//     borderTopRightRadius: 32,
//   } as ViewStyle,
//
//   ModalContainer: {
//     flex: 1,
//     // height: '100%',
//     // backgroundColor: '#FFFFFF',
//     // borderTopLeftRadius: 32,
//     // borderTopRightRadius: 32,
//   } as ViewStyle,
//
//   BackDropContainer: {
//     flex: 5,
//     // backgroundColor: '#00000099',
//     // opacity: 1
//   } as ViewStyle,
//
//   CloseButtonContainer: {
//     // flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     paddingBottom: 6,
//     paddingTop: 15,
//     backgroundColor: 'transparent',
//     borderTopLeftRadius: 32,
//     borderTopRightRadius: 32,
//   } as ViewStyle,
//
//   CloseHandleContainer: {
//     backgroundColor: '#9D9D9D',
//     height: 4,
//     width: 32,
//     borderRadius: 5,
//     alignSelf: 'center',
//     position: 'absolute',
//     bottom: 5
//   } as ViewStyle,
//
//   CheckboxFilterContainer: {
//     flex: 1,
//     // flexDirection: 'column',
//     // justifyContent: 'center',
//     marginTop: 14,
//   } as ViewStyle,
//
//   BuyInFilterContainer: {
//     flex: 1,
//     // flexDirection: 'column',
//     // justifyContent: 'center',
//     marginLeft: 16,
//     marginTop: 28,
//   } as ViewStyle,
//
//   FilterCategory: {
//     flexDirection: 'row',
//     borderTopWidth: 1,
//     borderColor: '#9E9E9E',
//     flex: 1,
//   } as ViewStyle,
//
//   FilterCategoryValuesContainer: {
//     position: 'absolute',
//     // zIndex: 1000,
//     // top: 0,
//     // bottom: 0,
//     // right: 0,
//     left: 4,
//     width: '42.5%',
//     height: 48,
//     // backgroundColor: 'red',
//   } as ViewStyle,
//
//   FilterCategoryIndicator: {
//     position: 'absolute',
//     // zIndex: 10000,
//     borderLeftColor: '#041B67',
//     borderLeftWidth: 4,
//     backgroundColor: '#FFFFFF',
//     height: 48,
//     left: 0,
//     top: 0,
//     width: '100%',
//   } as ViewStyle,
//
//   Filter: {
//     padding: 8,
//     height: 48,
//     justifyContent: 'center',
//   } as ViewStyle,
//   FilterChecked: {
//     backgroundColor: color.background,
//   } as ViewStyle,
//
//   FilterOptions: {
//     flex: 3,
//     backgroundColor: '#FAFAFA',
//   } as ViewStyle,
//
//   FilterTitle: {
//     fontSize: 12,
//     color: '#707070',
//     fontFamily: 'FiraSans-Regular',
//     marginHorizontal: 5,
//   } as TextStyle,
//   FilterTitleUnchecked: {
//     color: '#707070',
//   } as TextStyle,
//
//   SelectedFilterValue: {
//     fontSize: 10,
//     color: '#041B67',
//     fontFamily: 'FiraSans-Regular',
//     marginHorizontal: 5,
//   } as TextStyle,
//
//   ApplyFilter: {
//     fontSize: 14,
//     color: '#FFFFFF',
//     fontFamily: 'FiraSans-Medium',
//     lineHeight: 42,
//   } as TextStyle,
//
//   FilterResetButton: {
//     flex: 1,
//     alignItems: 'center',
//   } as ViewStyle,
//
//   FilterResetButtonContainer: {
//     marginHorizontal: 16,
//   } as ViewStyle,
//
//   ApplyButton: {
//     flex: 1,
//     marginRight: 16,
//   } as ViewStyle,
//
//   ApplyChangesButtonContainer: {
//     backgroundColor: '#041B67',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 8,
//   } as ViewStyle,
//
//   FilterOptionsTab: {
//     flex: 4,
//     borderLeftWidth: 1,
//     borderColor: '#9E9E9E',
//   } as ViewStyle,
//
//   ModalButtonContainer: {
//     flexDirection: 'row',
//     // flex: 2,
//     height: 60,
//     justifyContent: 'space-around',
//     alignItems: 'center',
//     borderTopWidth: 1,
//     borderColor: '#9E9E9E',
//   } as ViewStyle,
//
//   SelectionTitle: {
//     fontSize: 12,
//     fontFamily: 'FiraSans-Regular',
//     fontWeight: '400',
//     lineHeight: 16,
//     paddingLeft: 16,
//     flex: 1,
//   } as TextStyle,
//
//   SelectionContainer: {
//     flexDirection: 'row',
//     paddingLeft: 16,
//     paddingVertical: 14,
//     alignItems: 'center',
//   } as ViewStyle,
//
//   UncheckedIcon: {
//     height: 16,
//     width: 16,
//     borderWidth: 1,
//     borderColor: '#041B67',
//   } as ViewStyle,
//
//   PlayersFilterContainer: ({
//     marginVertical: 11,
//   } as unknown) as ViewStyle,
//
//   PlayersTitle: {
//     color: '#272933',
//     fontFamily: 'FiraSans-Regular',
//     fontSize: 14,
//   } as TextStyle,
//
//   RadioGroupContainer: {
//     marginTop: 14,
//   } as ViewStyle,
//
//   RadioButtonTitleSelected: {
//     color: '#707070',
//   } as TextStyle,
//
//   RadioButtonUncheckedIcon: {
//     borderRadius: 360,
//     height: 10,
//     width: 10,
//     borderWidth: 1,
//     borderColor: '#272933',
//   } as ViewStyle,
//
//   ButtonTitle: {
//     fontFamily: 'FiraSans-Regular',
//     color: '#9E9E9E',
//     lineHeight: 16,
//     fontSize: 12,
//     marginVertical: 5,
//   } as TextStyle,
//
//   ButtonContainer: {
//     borderWidth: 1,
//     borderRadius: 6.35,
//     borderColor: '#9E9E9E',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 7,
//     justifyContent: 'center',
//     marginRight: 16,
//   } as ViewStyle,
//
//   UnCheckedIcon: {
//     height: 15,
//     width: 15,
//     borderWidth: 1,
//     borderColor: '#041B67',
//   } as ViewStyle,
//
//   ClearAllButton: {
//     color: '#041B67',
//     fontSize: 12,
//     fontFamily: 'FiraSans-Regular',
//   } as TextStyle,
//
//   BuyInValuesContainer: {
//     height: 100,
//   } as ViewStyle,
//
//   BuyInTitle: {
//     fontSize: 13,
//     color: '#707070',
//     fontFamily: 'FiraSans-Regular',
//   } as TextStyle,
//
//   BuyInRange: {
//     fontSize: 20,
//     color: '#242424',
//     fontFamily: 'FiraSans-Medium',
//     marginTop: 10,
//   } as TextStyle,
//
//   BuyInLabel: {
//     fontSize: 11,
//     color: '#707070',
//     fontFamily: 'FiraSans-Regular',
//   } as TextStyle,
//
//   SliderContainer: {
//     flexDirection: 'row',
//     flex: 5,
//     marginBottom: 15,
//   } as ViewStyle,
//
//   SliderContentContainer: {
//     flex: 1,
//     justifyContent: 'center',
//   } as ViewStyle,
//
//   Slider: {
//     width: '30%',
//     height: '100%',
//   },
//   EmptyContainer: {
//     flex: 0.5,
//   } as ViewStyle,
//
//   BuyInLabelContainer: {
//     justifyContent: 'space-between',
//     flex: 0.8,
//   } as ViewStyle,
// })
