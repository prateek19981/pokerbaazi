// import * as React from 'react'
// import { observer } from 'mobx-react-lite'
// import {
//   Dimensions,
//   StatusBar,
//   View,
//   TouchableOpacity,
//   Text,
//   FlatList,
//   TouchableWithoutFeedback,
// } from 'react-native'
// import styles from '../lobby-welcome/lobby-welcome.styles'
// import { useEffect, useState, useRef } from 'react'
// import AllActiveIcon from './assets/all-active-icon.svg'
// import SatellitesIcon from './assets/satellites-icon.svg'
// import NpsIcon from './assets/nps-icon.svg'
// import PplIcon from './assets/ppl-icon.svg'
// import { LobbyTournamentAll } from './screens/lobby-tournament-all/lobby-tournament-all'
// import { LobbyTournamentNps } from './screens/lobby-tournament-nps/lobby-tournament-nps'
// import { LobbyTournamentSatellites } from './screens/lobby-tournament-satellites/lobby-tournament-satellites'
// import { LobbyTournamentPpl } from './screens/lobby-tournament-ppl/lobby-tournament-ppl'
// import { useIsFocused, useNavigation } from '@react-navigation/native'
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
//
// import Modal from 'react-native-modal'
// import CardView from 'react-native-cardview'
// import { lobbyGamesHeaderStyles as modalStyles } from '../../components/lobby-games-header/lobby-games-header.styles'
// import MyTickets from '../../components/lobby-games-header/assets/my-tickets.svg'
// import RegisteredTourneys from '../../components/lobby-games-header/assets/registered-tourneys.svg'
// import LeaderBoards from '../../components/lobby-games-header/assets/leader-boards.svg'
// import QuestionIcon from '../../components/lobby-games-header/assets/question-icon.svg'
// import WalletIcon from '../../components/lobby-games-header/assets/wallet-icon.svg'
// import Ellipsis from '../../components/lobby-games-header/assets/ellipsis.svg'
// import BackIcon from '../../components/lobby-games-header/assets/back-icon.svg'
// import CrossIcon from '../../components/lobby-games-header/assets/cross-icon.svg'
// import { BlurView } from '@react-native-community/blur'
//
// import { globalState } from 'mobx/lib/core/globalstate'
// import { Color } from '../../utils/colors'
//
// const Tab = createMaterialTopTabNavigator()
//
// export interface LobbyTournamentProps {}
//
// const customProps = {
//   title: 'Tournaments',
//   arrowImg: BackIcon,
//   headerIcon1: QuestionIcon,
//   headerIcon2: WalletIcon,
//   headerIcon3: Ellipsis,
//   dropDownIcon1: MyTickets,
//   dropDownIcon2: RegisteredTourneys,
//   dropDownIcon3: LeaderBoards,
//   dropDownIcon4: LeaderBoards,
//   dropDownIcon5: LeaderBoards,
//   dropDownText1: 'My Tickets',
//   dropDownText2: 'Registered Tourneys',
//   dropDownText3: 'Leaderboards',
//   dropDownText4: 'Tutorial',
//   dropDownText5: 'How to play tournaments',
//   dropDownHeight: 209,
//   dropDownWidth: 213,
// }
//
// export const LobbyTournament: React.FunctionComponent<LobbyTournamentProps> = observer(props => {
//   const isFocused = useIsFocused()
//   const [showTooltip, setTooltip] = useState(false)
//   const [navigationScreen, setNavigationScreen] = useState(false)
//   const flatListRef = useRef(null)
//   const navigation = useNavigation()
//   let contentOffsetY = 0
//   const pageOffsetY = 0
//   const [itemVar, setItemVar] = useState(null)
//
//   const infoActionMethod = () => {
//     setTooltip(true)
//   }
//
//   // NOTE: These values are consistent with YouTube
//   // header/footer, this is approved by Avneet. Do
//   // not change.
//   const { width } = Dimensions.get('window')
//   // const footerHeight = 50 + (insets.bottom === 0 ? 12 : 0)
//   const { width: viewportWidth, height: viewportHeight } = Dimensions.get('window')
//
//   const blurModalToggle = () => {
//     setNavigationScreen(true)
//   }
//
//   useEffect(() => {
//     // navigation.setOptions({ toggleDropDown: infoActionMethod, toggleModal: blurModalToggle })
//     navigation.setOptions({
//       headerCenter: () => (
//         <TouchableOpacity
//           style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}
//           onPress={blurModalToggle}
//         >
//           <Text style={modalStyles.TitleText}>{customProps.title}</Text>
//           <View style={modalStyles.HeaderTextTriangle}></View>
//         </TouchableOpacity>
//       ),
//       headerRight: () => (
//         <View style={modalStyles.ActionsContainer}>
//           <TouchableOpacity
//             activeOpacity={0.6}
//             style={modalStyles.IconStyle}
//             hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
//           >
//             <customProps.headerIcon2 />
//           </TouchableOpacity>
//           <TouchableOpacity
//             activeOpacity={0.6}
//             onPress={infoActionMethod}
//             style={modalStyles.IconStyle}
//             hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
//           >
//             <customProps.headerIcon3 />
//           </TouchableOpacity>
//         </View>
//       ),
//     })
//   })
//
//   let dataArr: any = [
//     { title: 'Home', key: 'home' },
//     {
//       title: 'Cash Games',
//       key: 'cashGames',
//     },
//     { title: 'Tournaments', key: 'tournaments' },
//     { title: 'OFC', key: 'ofc' },
//     {
//       title: 'Freerolls & Practice',
//       key: 'freeRollsAndPractice',
//     },
//     { title: 'Sit & Go', key: 'sitAndGo' },
//   ]
//
//   const onScrollMomentum = e => {
//     const contentOffset = e.nativeEvent.contentOffset.y
//     contentOffsetY < contentOffset ? addingValuesInListOnEndReached() : loadMoreOnTop()
//     contentOffsetY = contentOffset
//   }
//
//   const _renderListItem = ({ item }) => {
//     return (
//       // <View style={modalStyles.FlatListItem}>
//       <TouchableWithoutFeedback
//         style={modalStyles.FlatListItem}
//         onPress={() => {
//           navigatingToScreens()
//           setItemVar(item)
//         }}
//       >
//         <Text
//           style={
//             customProps.title === item.title
//               ? {
//                   ...modalStyles.NavigationTextNormal,
//                   ...{ fontFamily: 'FiraSans-Medium', fontSize: 20 },
//                 }
//               : modalStyles.NavigationTextNormal
//           }
//         >
//           {item.title}
//         </Text>
//       </TouchableWithoutFeedback>
//       // </View>
//     )
//   }
//
//   const addingValuesInListOnEndReached = () => {
//     const i = dataArr.length
//     dataArr.push({ title: 'Home', key: 'home' + i })
//     dataArr.push({ title: 'Cash Games', key: 'cashGames' + i })
//     dataArr.push({ title: 'Tournaments', key: 'tournaments' + i })
//     dataArr.push({ title: 'OFC', key: 'ofc' + i })
//     dataArr.push({ title: 'Freerolls & Practice', key: 'freeRollsAndPractice' + i })
//     dataArr.push({ title: 'Sit & Go', key: 'sitAndGo' + i })
//   }
//
//   const loadMoreOnTop = () => {
//     const i = dataArr.length
//     dataArr.unshift({ title: 'Sit & Go', key: 'sitAndGo' + i })
//     dataArr.unshift({ title: 'Freerolls & Practice', key: 'freeRollsAndPractice' + i })
//     dataArr.unshift({ title: 'OFC', key: 'ofc' + i })
//     dataArr.unshift({ title: 'Tournaments', key: 'tournaments' + i })
//     dataArr.unshift({ title: 'Cash Games', key: 'cashGames' + i })
//     dataArr.unshift({ title: 'Home', key: 'home' + i })
//     const newOffset = pageOffsetY + 690
//     contentOffsetY = newOffset
//     scrollToOffset(newOffset)
//   }
//   const navigatingToScreens = () => {
//     setNavigationScreen(false)
//   }
//   const switchToCashGames = React.useMemo(
//     () => () => {
//       setItemVar(null)
//       navigation.navigate('LobbyCashGames')
//     },
//     [navigation],
//   )
//
//   const switchToTournament = React.useMemo(
//     () => () => {
//       setItemVar(null)
//       navigation.navigate('LobbyTournament')
//     },
//     [navigation],
//   )
//
//   const switchToWelcome = React.useMemo(
//     () => () => {
//       setItemVar(null)
//       navigation.navigate('DrawerNavigation')
//     },
//     [navigation],
//   )
//
//   const switchToOfc = React.useMemo(
//     () => () => {
//       setItemVar(null)
//       navigation.navigate('LobbyOfc')
//     },
//     [navigation],
//   )
//
//   const scrollToOffset = offset => {
//     flatListRef.current !== null
//       ? flatListRef.current.scrollToOffset({ animated: false, offset })
//       : null
//   }
//
//   const navigationMethod = () => {
//     if (itemVar && itemVar.title === 'Home') {
//       switchToWelcome()
//     } else if (itemVar && itemVar.title === 'Cash Games') {
//       switchToCashGames()
//     } else if (itemVar && itemVar.title === 'Tournaments') {
//       switchToTournament()
//     } else if (itemVar && itemVar.title === 'OFC') {
//       switchToOfc()
//     }
//   }
//
//   const blurModal = () => (
//     <Modal
//       isVisible={navigationScreen}
//       animationIn="fadeIn"
//       animationOut="fadeOut"
//       animationOutTiming={300}
//       backdropOpacity={0.5}
//       coverScreen={false}
//       onModalHide={() => navigationMethod()}
//       backdropColor={Color.GREY_36}
//     >
//       <BlurView
//         style={[
//           modalStyles.BlurStyle,
//           { height: viewportHeight + 300, width: viewportWidth + 100 },
//         ]}
//         // viewRef={navigationScreen}
//         blurType="dark"
//         blurAmount={20}
//         reducedTransparencyFallbackColor={Color.WHITE}
//       />
//       <View style={modalStyles.FlatListView}>
//         <FlatList
//           data={dataArr}
//           onScrollBeginDrag={onScrollMomentum}
//           renderItem={_renderListItem}
//           onEndReachedThreshold={0.1}
//           onEndReached={addingValuesInListOnEndReached}
//           showsVerticalScrollIndicator={false}
//           refreshing={false}
//           ref={flatListRef}
//           // onRefresh={loadMoreOnTop}
//           overScrollMode={'never'}
//           bounces={false}
//           removeClippedSubviews={true}
//           getItemLayout={(data, index) => ({
//             index,
//             offset: 60 * index,
//             length: 60,
//           })}
//         />
//       </View>
//       <CrossIcon
//         style={modalStyles.CrossIconStyle}
//         onPress={() => {
//           dataArr = []
//           setNavigationScreen(v => !v)
//         }}
//       />
//     </Modal>
//   )
//
//   // This is an experimentally defined fix for Android without notches.
//   // if (headerHeight <= 68) headerHeight += 10
//   // let headerHeight = 60 + insets.top
//   // const windowHeight = Dimensions.get('window').height
//   // if (windowHeight < 660) {
//   //   headerHeight = 40 + insets.top
//   // }
//
//   return (
//     <View edges={['right', 'left']} style={[styles.Root, { padding: 0 }]}>
//       <StatusBar barStyle="light-content" translucent={true} backgroundColor={'transparent'} />
//       {/*<LobbyGamesHeader*/}
//       {/*  preset="tournaments"*/}
//       {/*  infoIconAction={() => infoActionMethod}*/}
//       {/*  blurModalToggle={() => blurModalToggle}*/}
//       {/*  style={{*/}
//       {/*    zIndex: 2,*/}
//       {/*    // height: headerHeight,*/}
//       {/*    // zIndex: 1010,*/}
//       {/*    // elevation: 100,*/}
//       {/*  }}*/}
//       {/*/>*/}
//
//       <Modal
//         style={{ justifyContent: 'flex-start' }}
//         animationIn="fadeIn"
//         isVisible={showTooltip}
//         coverScreen={false}
//         backdropTransitionOutTiming={0}
//         useNativeDriver={true}
//         animationInTiming={50}
//         animationOutTiming={50}
//         backdropColor={'transparent'}
//         animationOut="fadeOut"
//         onBackdropPress={() => setTooltip(false)}
//       >
//         {/*top: headerHeight - 33*/}
//         <View style={{ position: 'absolute', right: -10 }}>
//           <View style={modalStyles.Triangle} />
//           <CardView
//             style={[
//               modalStyles.DropDownParentView,
//               {
//                 height: customProps.dropDownHeight,
//                 width: customProps.dropDownWidth,
//               },
//             ]}
//             cornerOverlap={true}
//             cornerRadius={5}
//             cardElevation={20}
//             cardMaxElevation={20}
//           >
//             <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
//               <customProps.dropDownIcon1 style={modalStyles.DropDownIcon} />
//               <Text style={modalStyles.DropDownText}>{customProps.dropDownText1}</Text>
//             </TouchableOpacity>
//             <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
//               <customProps.dropDownIcon2 style={modalStyles.DropDownIcon} />
//               <Text style={modalStyles.DropDownText}>{customProps.dropDownText2}</Text>
//             </TouchableOpacity>
//             <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
//               <customProps.dropDownIcon3 style={modalStyles.DropDownIcon} />
//               <Text style={modalStyles.DropDownText}>{customProps.dropDownText3}</Text>
//             </TouchableOpacity>
//
//             <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
//               <customProps.dropDownIcon4 style={modalStyles.DropDownIcon} />
//               <Text style={modalStyles.DropDownText}>{customProps.dropDownText4}</Text>
//             </TouchableOpacity>
//             <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
//               <customProps.dropDownIcon5 style={modalStyles.DropDownIcon} />
//               <Text style={modalStyles.DropDownText}>{customProps.dropDownText5}</Text>
//             </TouchableOpacity>
//           </CardView>
//         </View>
//       </Modal>
//
//       {blurModal()}
//       <View style={{ flex: 1 }}>
//         <Tab.Navigator
//           initialLayout={{ width: width, height: 100 }}
//           tabBarOptions={{
//             indicatorStyle: {
//               height: 3,
//               width: 52,
//               backgroundColor: Color.BLUE_04,
//               marginHorizontal: (width / 4 - 52) / 2,
//             },
//             showIcon: true,
//             activeTintColor: Color.BLUE_04,
//             inactiveTintColor: 'grey',
//             labelStyle: { fontSize: 10, justifyContent: 'center', alignItems: 'center' },
//             iconStyle: { height: 20, justifyContent: 'center', alignItems: 'center' },
//             pressColor: 'transparent',
//           }}
//         >
//           <Tab.Screen
//             options={{
//               tabBarIcon: ({ focused }) => (focused ? <AllActiveIcon /> : <AllActiveIcon />),
//             }}
//             name="All"
//             component={LobbyTournamentAll}
//           />
//
//           <Tab.Screen
//             options={{
//               tabBarIcon: ({ focused }) => (focused ? <SatellitesIcon /> : <SatellitesIcon />),
//             }}
//             name="Satellites"
//             component={LobbyTournamentSatellites}
//           />
//           <Tab.Screen
//             options={{
//               tabBarIcon: ({ focused }) => (focused ? <NpsIcon /> : <NpsIcon />),
//             }}
//             name="Nps"
//             component={LobbyTournamentNps}
//           />
//           <Tab.Screen
//             options={{
//               tabBarIcon: ({ focused }) => (focused ? <PplIcon /> : <PplIcon />),
//             }}
//             name="Ppl"
//             component={LobbyTournamentPpl}
//           />
//         </Tab.Navigator>
//       </View>
//     </View>
//   )
// })
