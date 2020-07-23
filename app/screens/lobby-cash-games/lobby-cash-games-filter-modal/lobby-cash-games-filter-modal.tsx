// import * as React from 'react'
// import { View, TouchableOpacity, Animated, Easing, Text, SafeAreaView, Platform, StatusBar } from 'react-native'
// import { observer, useObserver } from 'mobx-react-lite'
// import { lobbyCashGamesFilterModalStyles as styles } from './lobby-cash-games-filter-modal.styles'
// import { LobbyCashGamesFilterModalProps } from './lobby-cash-games-filter-modal-props'
// import { useEffect, useState, useRef } from 'react'
// import RadioForm, { RadioButtonInput } from 'react-native-simple-radio-button'
// import CheckboxFilled from './assets/checkbox-filled.svg'
// import CheckBox from 'react-native-check-box'
// import { useNavigation } from '@react-navigation/native'
//
// import Modal from 'react-native-modal'
// import { useSafeAreaInsets } from 'react-native-safe-area-context'
// import { applySnapshot, getSnapshot } from 'mobx-state-tree'
// import { useStores } from '../../../models/root-store'
// import RangeSlider from 'rn-range-slider'
// import NetInfo from '@react-native-community/netinfo'
// import { filters } from '../../../models/lobby-cash-games-filter'
// import { PanGestureHandler } from 'react-native-gesture-handler'
// import { Color } from '../../../utils/colors'
//
// export const LobbyCashGamesFilterModal: React.FunctionComponent<LobbyCashGamesFilterModalProps> = observer(
//   props => {
//     /* const {
//       blindsFilterValues,
//       gameTypeFilterValues,
//       sortByValues,
//       filterOptions,
//       handleFilterButtonPress,
//       visible,
//       filters,
//       toggleModal,
//     } = props */
//
//     const navigation = useNavigation()
//
//     // const blindsFilterValues = props.route.params.blindsFilterValues
//     // const gameTypeFilterValues = props.route.params.gameTypeFilterValues
//     // const sortByValues = props.route.params.sortByValues
//     // const filterOptions = props.route.params.filterOptions
//     // const handleFilterButtonPress = props.route.params.handleFilterButtonPress
//     // console.log(handleFilterButtonPress)
//     // const visible = props.route.params.visible
//     // const filters = props.route.params.filters
//     // const toggleModal = props.route.params.toggleModal
//
//     const blindsFilterValues = ['Low', 'Mid', 'High']
//     const buyInFilterValues = ['Low', 'Mid', 'High']
//     const gameTypeFilterValues = ['Texas', 'PLO']
//     const sortByValues = [
//       { label: 'Players: High to Low', value: 0 },
//       { label: 'Players: Low to High', value: 1 },
//       { label: 'Stakes: High to Low', value: 2 },
//       { label: 'Stakes: Low to High', value: 3 },
//     ]
//     const filterOptions = ['Sort By', 'Blinds', 'Game Type', 'Buy In']
//
//     // console.log(filterOptions)
//
//     const { lobbyCashGamesFilterStore, lobbyCashGamesStore } = useStores()
//     const _ranger = useRef(null)
//     const [animView, setAnimView] = useState(new Animated.Value(0))
//     const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
//     const buttons = filterOptions.map((val, index) => ({
//       check: index === 0 ? useState(true) : useState(false),
//       selectedFilter: useState(''),
//       counterTranslateValue: useState(new Animated.Value(0)),
//       filterTranslateValue: useState(new Animated.Value(0)),
//       counterOpacityValue: useState(new Animated.Value(0)),
//     }))
//     const getIdentifier = title => {
//       if (title === 'Texas' || title === 'PLO') {
//         return 'gameType'
//       } else {
//         return 'blinds'
//       }
//     }
//     const handleFilterButtonPress = (identifier, index, title) => {
//       getIdentifier(title) === 'gameType'
//         ? lobbyCashGamesFilterStore.setFilter(
//           'gameType',
//           title,
//           !lobbyCashGamesFilterStore.getCurrentGameTypeState(title),
//         )
//         : lobbyCashGamesFilterStore.setFilter(
//           'blinds',
//           title,
//           !lobbyCashGamesFilterStore.getCurrentBlindsState(title),
//         )
//     }
//
//     const [blindsFilter, setBlindsFilter] = useState(false)
//     const [valueIdx, setValueIdx] = useState(0)
//     const [minBuyIn, setMinBuyIn] = useState(lobbyCashGamesStore.getMinBuyIn())
//     const [maxBuyIn, setMaxBuyIn] = useState(lobbyCashGamesStore.getMaxBuyIn())
//     const [filterSnapshot, setFilterSnapshot] = useState(null)
//     let translateFilterCounter
//     const insets = useSafeAreaInsets()
//     const marginToAdd = Platform.OS === 'ios' ? 0 : insets.top
//     // console.log(insets.top)
//
//     useEffect(() => {
//       buttons[0].selectedFilter[1](lobbyCashGamesFilterStore.sortBy)
//     })
//
//     useEffect(() => {
//       setFilterSnapshot(getSnapshot(lobbyCashGamesFilterStore))
//       NetInfo.fetch().then(state => {
//         setInternetConnectionStatus(!state.isConnected)
//       })
//     }, [])
//
//     useEffect(() => {
//       buttons[1].selectedFilter[1]('' + lobbyCashGamesFilterStore.blinds.counter)
//       buttons[2].selectedFilter[1]('' + lobbyCashGamesFilterStore.gameType.counter)
//       buttons[3].selectedFilter[1]('' + lobbyCashGamesFilterStore.buyIn.counter)
//     })
//
//     const selectSortBy = (obj, i) => {
//       buttons[0].selectedFilter[1](obj.label)
//       lobbyCashGamesFilterStore.setFilter('sortBy', obj.label, true)
//       setValueIdx(i)
//     }
//     /* const getIdentifier = title => {
//       if (title === 'Texas' || title === 'PLO') {
//         return 'gameType'
//       } else {
//         return 'blinds'
//       }
//     } */
//     const syncGameType = () => {
//       gameTypeFilterValues.map(title => {
//         lobbyCashGamesFilterStore.setFilter(
//           'gameType',
//           title,
//           !lobbyCashGamesFilterStore.getCurrentGameTypeState(title),
//         )
//       })
//       blindsFilterValues.map(title => {
//         lobbyCashGamesFilterStore.setFilter(
//           'blinds',
//           title,
//           !lobbyCashGamesFilterStore.getCurrentBlindsState(title),
//         )
//       })
//       filters.map((title, index) => {
//         handleFilterButtonPress(getIdentifier(title), index, title)
//       })
//     }
//     const value = 48
//     // @ts-ignore
//     const renderFilter = () => {
//       if (buttons[0].check[0]) {
//         return (
//           <View style={styles.RadioGroupContainer}>
//             <RadioForm animation={false} accessible={false}>
//               {sortByValues.map((obj, i) => {
//                 return (
//                   <TouchableOpacity
//                     key={i}
//                     style={styles.SelectionContainer}
//                     activeOpacity={1}
//                     onPress={() => selectSortBy(obj, i)}
//                   >
//                     <RadioButtonInput
//                       pointerEvents={'none'}
//                       accessible={false}
//                       obj={obj}
//                       index={i}
//                       isSelected={lobbyCashGamesFilterStore.sortBy === obj.label}
//                       borderWidth={1}
//                       buttonSize={10}
//                       buttonOuterSize={16}
//                       buttonInnerColor={'#041B67'}
//                       buttonOuterColor={'#041B67'}
//                       onPress={() => {
//                         selectSortBy(obj, i)
//                       }}
//                     />
//                     <Text
//                       suppressHighlighting={true}
//                       onPress={() => {
//                         selectSortBy(obj, i)
//                       }}
//                       style={[
//                         styles.SelectionTitle,
//                         lobbyCashGamesFilterStore.sortBy !== obj.label &&
//                         styles.RadioButtonTitleSelected,
//                       ]}
//                     >
//                       {obj.label}
//                     </Text>
//                   </TouchableOpacity>
//                 )
//               })}
//             </RadioForm>
//           </View>
//         )
//       } else if (buttons[1].check[0]) {
//         return (
//           <View style={styles.CheckboxFilterContainer}>
//             {blindsFilterValues.map((title, index) => {
//               return (
//                 <TouchableOpacity
//                   key={index}
//                   activeOpacity={1}
//                   style={styles.SelectionContainer}
//                   onPress={() => {
//                     setTimeout(() => {
//                       translateFilterCounter(1)
//                       setBlindsFilter(!blindsFilter)
//                       lobbyCashGamesFilterStore.setFilter(
//                         'blinds',
//                         title,
//                         !lobbyCashGamesFilterStore.getCurrentBlindsState(title),
//                       )
//                       buttons[1].selectedFilter[1]('' + lobbyCashGamesFilterStore.blinds.counter)
//                     })
//                   }}
//                 >
//                   <CheckBox
//                     key={index}
//                     isChecked={lobbyCashGamesFilterStore.getCurrentBlindsState(title)}
//                     checkedImage={<CheckboxFilled width={15} height={15}/>}
//                     unCheckedImage={<View style={styles.UnCheckedIcon}/>}
//                     onClick={() => {
//                       translateFilterCounter(1)
//                       setBlindsFilter(!blindsFilter)
//                       lobbyCashGamesFilterStore.setFilter(
//                         'blinds',
//                         title,
//                         !lobbyCashGamesFilterStore.getCurrentBlindsState(title),
//                       )
//                       buttons[1].selectedFilter[1](
//                         '' + lobbyCashGamesFilterStore.getCounter('blinds'),
//                       )
//                     }}
//                   />
//                   <Text
//                     suppressHighlighting={true}
//                     onPress={() => {
//                       translateFilterCounter(1)
//                       setBlindsFilter(!blindsFilter)
//                       lobbyCashGamesFilterStore.setFilter(
//                         'blinds',
//                         title,
//                         !lobbyCashGamesFilterStore.getCurrentBlindsState(title),
//                       )
//                       buttons[1].selectedFilter[1](
//                         '' + lobbyCashGamesFilterStore.getCounter('blinds'),
//                       )
//                     }}
//                     style={[
//                       styles.SelectionTitle,
//                       !lobbyCashGamesFilterStore.getCurrentBlindsState(title) &&
//                       styles.RadioButtonTitleSelected,
//                     ]}
//                   >
//                     {title}
//                   </Text>
//                 </TouchableOpacity>
//               )
//             })}
//           </View>
//         )
//       } else if (buttons[2].check[0]) {
//         return (
//           <View style={styles.CheckboxFilterContainer}>
//             {gameTypeFilterValues.map((title, index) => {
//               return (
//                 <TouchableOpacity
//                   key={index}
//                   activeOpacity={1}
//                   style={styles.SelectionContainer}
//                   onPress={() => {
//                     translateFilterCounter(2)
//                     setBlindsFilter(!blindsFilter)
//                     lobbyCashGamesFilterStore.setFilter(
//                       'gameType',
//                       title,
//                       !lobbyCashGamesFilterStore.getCurrentGameTypeState(title),
//                     )
//                     lobbyCashGamesFilterStore.getCounter('gameTpe')
//                   }}
//                 >
//                   <CheckBox
//                     key={index}
//                     isChecked={lobbyCashGamesFilterStore.getCurrentGameTypeState(title)}
//                     checkedImage={<CheckboxFilled width={15} height={15}/>}
//                     unCheckedImage={<View style={styles.UnCheckedIcon}/>}
//                     onClick={() => {
//                       translateFilterCounter(2)
//                       setBlindsFilter(!blindsFilter)
//                       lobbyCashGamesFilterStore.setFilter(
//                         'gameType',
//                         title,
//                         !lobbyCashGamesFilterStore.getCurrentGameTypeState(title),
//                       )
//                       lobbyCashGamesFilterStore.getCounter('gameTpe')
//                     }}
//                   />
//                   <Text
//                     suppressHighlighting={true}
//                     onPress={() => {
//                       translateFilterCounter(2)
//                       setBlindsFilter(!blindsFilter)
//                       lobbyCashGamesFilterStore.setFilter(
//                         'gameType',
//                         title,
//                         !lobbyCashGamesFilterStore.getCurrentGameTypeState(title),
//                       )
//                       lobbyCashGamesFilterStore.getCounter('gameTpe')
//                     }}
//                     style={[
//                       styles.SelectionTitle,
//                       !lobbyCashGamesFilterStore.getCurrentGameTypeState(title) &&
//                       styles.RadioButtonTitleSelected,
//                     ]}
//                   >
//                     {title}
//                   </Text>
//                 </TouchableOpacity>
//               )
//             })}
//           </View>
//         )
//       } else if (buttons[3].check[0]) {
//         return (
//           <View style={styles.BuyInFilterContainer}>
//             <View style={styles.BuyInValuesContainer}>
//               <Text style={styles.BuyInTitle}>Buy In</Text>
//               <Text style={styles.BuyInRange}>
//                 {minBuyIn}k - {maxBuyIn}k
//               </Text>
//             </View>
//             <View style={styles.SliderContainer}>
//               <View style={styles.BuyInLabelContainer}>
//                 <Text style={styles.BuyInLabel}>Min BuyIn</Text>
//                 <Text style={styles.BuyInLabel}> Max BuyIn</Text>
//               </View>
//               <View style={styles.SliderContentContainer}>
//                 <RangeSlider
//                   ref={_ranger}
//                   style={styles.Slider}
//                   rangeEnabled={true}
//                   lineWidth={2}
//                   min={lobbyCashGamesStore.getMinBuyIn()}
//                   max={lobbyCashGamesStore.getMaxBuyIn()}
//                   thumbRadius={13}
//                   thumbBorderWidth={0}
//                   thumbColor={'#0175E3'}
//                   step={1}
//                   selectionColor={'#0175E3'}
//                   blankColor={'#CFCFCF'}
//                   vertical={true}
//                   onValueChanged={(low, high, fromUser) => {
//                     setMinBuyIn(low)
//                     setMaxBuyIn(high)
//                     lobbyCashGamesFilterStore.setBuyInRange(low, high)
//                   }}
//                 />
//               </View>
//             </View>
//             <View style={styles.EmptyContainer}/>
//           </View>
//         )
//       }
//     }
//     return useObserver(() => (
//       <View style={[styles.ModalStyle, { marginTop: marginToAdd }]}>
//         {/* <View style={styles.CloseButtonContainer}>
//           <TouchableOpacity
//             style={styles.CloseHandleContainer}
//             onPress={() => {
//               // toggleModal(false)
//               applySnapshot(lobbyCashGamesFilterStore, filterSnapshot)
//               navigation.goBack()
//             }}
//           />
//         </View> */}
//         <View style={styles.ModalContainer}>
//           {/*<TouchableOpacity*/}
//           {/*  style={styles.SortAndFilter}*/}
//           {/*  onPress={() => {*/}
//           {/*    // toggleModal(false)*/}
//           {/*    applySnapshot(lobbyCashGamesFilterStore, filterSnapshot)*/}
//           {/*    navigation.goBack()*/}
//           {/*  }}>*/}
//           {/*  <Text style={styles.SortAndFilterTitle}>Sort and Filters</Text>*/}
//           {/*</TouchableOpacity>*/}
//
//           <View style={styles.FilterCategory}>
//             <Animated.View style={styles.FilterOptions}>
//               <Animated.View
//                 style={[styles.FilterCategoryIndicator, { transform: [{ translateY: animView }] }]}
//               />
//               {filterOptions.map((val, index) => {
//                 const filterCountPosition = buttons[index].counterTranslateValue[0].interpolate({
//                   inputRange: [0, 1],
//                   outputRange: [0, 1],
//                 })
//                 const filterValuePosition = buttons[index].filterTranslateValue[0].interpolate({
//                   inputRange: [0, 1],
//                   outputRange: [0, 1],
//                 })
//                 translateFilterCounter = index => {
//                   Animated.timing(buttons[index].counterTranslateValue[0], {
//                     toValue: buttons[index].selectedFilter[0] === '0' ? 0 : 1,
//                     duration: 300,
//                     useNativeDriver: true,
//                     easing: Easing.inOut(Easing.linear),
//                   }).start()
//                 }
//                 const opacity = index => {
//                   Animated.timing(buttons[index].counterOpacityValue[0], {
//                     toValue: 1,
//                     duration: 500,
//                     useNativeDriver: true,
//                     easing: Easing.inOut(Easing.linear),
//                   }).start()
//                 }
//
//                 return (
//                   <TouchableOpacity
//                     key={index}
//                     onPress={() => {
//                       for (let i = 0; i < filterOptions.length; i++) {
//                         if (i === index) {
//                           buttons[i].check[1](true)
//                         } else {
//                           buttons[i].check[1](false)
//                         }
//                       }
//
//                       Animated.timing(animView, {
//                         toValue: value * index,
//                         duration: 200,
//                         easing: Easing.inOut(Easing.linear),
//                         useNativeDriver: true,
//                       }).start()
//                     }}
//                     activeOpacity={1}
//                     style={styles.Filter}
//                   >
//                     <Animated.Text
//                       style={[
//                         styles.FilterTitle,
//                         // eslint-disable-next-line react-native/no-color-literals
//                         {
//                           color: buttons[index].check[0] ? '#242424' : '#707070',
//                           transform: [
//                             {
//                               translateY:
//                                 parseInt(buttons[index].selectedFilter[0]) <= 1 && index >= 1
//                                   ? filterValuePosition
//                                   : 0,
//                             },
//                           ],
//                         },
//                       ]}
//                     >
//                       {val}
//                     </Animated.Text>
//
//                     {buttons[index].selectedFilter[0] !== '0' && val !== 'Buy In' && (
//                       <Animated.Text
//                         style={[
//                           styles.SelectedFilterValue,
//                           {
//                             transform: [
//                               {
//                                 translateY:
//                                   parseInt(buttons[index].selectedFilter[0]) <= 1 && index >= 1
//                                     ? filterCountPosition
//                                     : 0,
//                               },
//                             ],
//                           },
//                         ]}
//                       >
//                         {buttons[index].selectedFilter[0] !== '0' &&
//                         buttons[index].selectedFilter[0]}{' '}
//                         {buttons[index].selectedFilter[0] !== '0' && index !== 0
//                           ? val === 'Buy In'
//                             ? minBuyIn + '-' + maxBuyIn
//                             : ' Selected'
//                           : ''}
//                       </Animated.Text>
//                     )}
//                     {val === 'Buy In' && (
//                       <Animated.Text
//                         style={[
//                           styles.SelectedFilterValue,
//                           {
//                             transform: [
//                               {
//                                 translateY:
//                                   parseInt(buttons[index].selectedFilter[0]) <= 1 && index >= 1
//                                     ? filterCountPosition
//                                     : 0,
//                               },
//                             ],
//                           },
//                         ]}
//                       >
//                         {minBuyIn + 'k - ' + maxBuyIn + 'k'}
//                       </Animated.Text>
//                     )}
//                   </TouchableOpacity>
//                 )
//               })}
//             </Animated.View>
//             <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
//           </View>
//           <View style={[styles.ModalButtonContainer, { height: insets.bottom !== 0 ? 83 : 60 }]}>
//             <View style={styles.FilterResetButton}>
//               <TouchableOpacity
//                 onPress={() => {
//                   lobbyCashGamesFilterStore.resetFilter()
//                   if (_ranger.current) {
//                     _ranger.current.setLowValue(lobbyCashGamesStore.getMinBuyIn())
//                     _ranger.current.setHighValue(lobbyCashGamesStore.getMaxBuyIn())
//                   }
//                   setMinBuyIn(lobbyCashGamesStore.getMinBuyIn())
//                   setMaxBuyIn(lobbyCashGamesStore.getMaxBuyIn())
//                   syncGameType()
//                   setFilterSnapshot(getSnapshot(lobbyCashGamesFilterStore))
//                 }}
//                 style={{ marginBottom: insets.bottom !== 0 ? 18 : 0 }}
//               >
//                 <Text style={styles.ClearAllButton}>Clear All</Text>
//               </TouchableOpacity>
//             </View>
//             <View style={styles.ApplyButton}>
//               <TouchableOpacity
//                 style={[
//                   styles.ApplyChangesButtonContainer,
//                   { marginBottom: insets.bottom !== 0 ? 18 : 0 },
//                 ]}
//                 onPress={() => {
//                   syncGameType()
//                   navigation.goBack()
//                   // toggleModal(false)
//                 }}
//               >
//                 <Text style={styles.ApplyFilter}>Apply</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </View>
//     ))
//   },
// )
