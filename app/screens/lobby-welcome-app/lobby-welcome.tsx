// import * as React from 'react'
// import { Dimensions, StatusBar, Text, View, Platform } from 'react-native'
// // import { observer } from 'mobx-react-lite'
// import { UserInformationStore } from '../../models/user-info'
// import { createNativeStackNavigator } from 'react-native-screens/native-stack'
// import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs'
//
// import { LobbyHome, LobbyCashier, LobbyMore, LobbyExplore, LobbyRewards } from '../../screens'
// import HomeActiveIcon from '../../components/lobby-footer/assets/home-active-icon.svg'
// import HomeInactiveIcon from '../../components/lobby-footer/assets/home-inactive-icon.svg'
// import RewardsActiveIcon from '../../components/lobby-footer/assets/rewards-active-icon.svg'
// import RewardsInactiveIcon from '../../components/lobby-footer/assets/rewards-inactive-icon.svg'
// import ExploreActiveIcon from '../../components/lobby-footer/assets/explore-active-icon.svg'
// import ExploreInactiveIcon from '../../components/lobby-footer/assets/explore-inactive-icon.svg'
// import CashierActiveIcon from '../../components/lobby-footer/assets/cashier-active-icon.svg'
// import CashierInactiveIcon from '../../components/lobby-footer/assets/cashier-inactive-icon.svg'
// import MoreActiveIcon from '../../components/lobby-footer/assets/more-active-icon.svg'
// import MoreInactiveIcon from '../../components/lobby-footer/assets/more-inactive-icon.svg'
// import Modal from 'react-native-modal'
// import { TabBar } from './TabBar'
// import { lobbyMainCarouselCardStyles as styles } from '../../components/lobby-main-carousel-card/lobby-main-carousel-card.styles'
// import { useState } from 'react'
// import { Color } from '../../utils/colors'
//
// const isIOS = Platform.OS === 'ios'
// const Tab = createBottomTabNavigator()
// // import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
// // const Tab = createMaterialTopTabNavigator()
// export interface LobbyWelcomeScreenProps {}
//
// const data = UserInformationStore.getUserInfo()
//
// export const LobbyWelcome: React.FunctionComponent<LobbyWelcomeScreenProps> = props => {
//   const [toolTip, setToolTip] = useState(false)
//
//   // const footerHeight = 50 + (insets.bottom === 0 ? 12 : 0)
//
//   const toggleToolTip = () => {
//     setToolTip(true)
//   }
//
//   const HomeStack = createNativeStackNavigator()
//   const CashierStack = createNativeStackNavigator()
//
//   const LobbyNavigator = () => {
//     return (
//       // <Tab.Navigator tabBar={(props: BottomTabBarProps) => <TabBar {...props} />}>
//       <Tab.Navigator
//         tabBarOptions={{
//           activeTintColor: Color.BLUE_04,
//           // safeAreaInsets: isIOS ? {} : { bottom: 0 },
//         }}
//       >
//         <Tab.Screen
//           options={{
//             tabBarIcon: ({ focused }) => (focused ? <HomeActiveIcon /> : <HomeInactiveIcon />),
//           }}
//           name="Home"
//         >
//           {function HomeStackNavigator() {
//             return (
//               <HomeStack.Navigator
//                 screenOptions={{
//                   headerStyle: {
//                     backgroundColor: Color.BLUE_04,
//                   },
//                   headerTintColor: '#fff',
//                   headerShown: true,
//                   headerBackTitle: '',
//                   headerHideShadow: true,
//                   stackAnimation: isIOS ? 'default' : 'fade',
//                 }}
//               >
//                 <HomeStack.Screen name="LobbyHome" options={{ headerTitle: '' }}>
//                   {() => <LobbyHome toggleToolTip={() => toggleToolTip} toolTip={toolTip} />}
//                 </HomeStack.Screen>
//               </HomeStack.Navigator>
//             )
//           }}
//         </Tab.Screen>
//
//         <Tab.Screen
//           options={{
//             tabBarIcon: ({ focused }) =>
//               focused ? <RewardsActiveIcon /> : <RewardsInactiveIcon />,
//           }}
//           name="Rewards"
//           component={LobbyRewards}
//         />
//         <Tab.Screen
//           options={{
//             tabBarIcon: ({ focused }) =>
//               focused ? <ExploreActiveIcon /> : <ExploreInactiveIcon />,
//           }}
//           name="Explore"
//           component={LobbyExplore}
//         />
//         <Tab.Screen
//           options={{
//             tabBarIcon: ({ focused }) =>
//               focused ? <CashierActiveIcon /> : <CashierInactiveIcon />,
//           }}
//           name="Cashier"
//           // component={LobbyCashier}
//         >
//           {function CashierStackNavigator() {
//             return (
//               <CashierStack.Navigator
//                 screenOptions={{
//                   headerStyle: {
//                     backgroundColor: Color.BLUE_04,
//                   },
//                   headerTintColor: '#fff',
//                   headerShown: true,
//                   headerBackTitle: '',
//                   headerHideShadow: true,
//                   stackAnimation: isIOS ? 'default' : 'fade',
//                 }}
//               >
//                 <CashierStack.Screen
//                   name="Cashier"
//                   component={LobbyCashier}
//                   options={{ headerTitle: '' }}
//                 />
//               </CashierStack.Navigator>
//             )
//           }}
//         </Tab.Screen>
//
//         <Tab.Screen
//           options={{
//             tabBarIcon: ({ focused }) => (focused ? <MoreActiveIcon /> : <MoreInactiveIcon />),
//           }}
//           name="More"
//           component={LobbyMore}
//         />
//       </Tab.Navigator>
//     )
//   }
//   return (
//     <View
//       style={{
//         flex: 1,
//       }}
//     >
//       <StatusBar barStyle="light-content" translucent={false} backgroundColor={'transparent'} />
//       <Modal
//         style={{ justifyContent: 'center' }}
//         animationIn="fadeIn"
//         animationInTiming={0.1}
//         isVisible={toolTip}
//         coverScreen={false}
//         backdropTransitionInTiming={0}
//         backdropTransitionOutTiming={0}
//         useNativeDriver={true}
//         animationOut="fadeOut"
//         animationOutTiming={0.1}
//         backdropColor={'transparent'}
//         onBackdropPress={() => setToolTip(false)}
//       >
//         <View />
//       </Modal>
//       {LobbyNavigator()}
//     </View>
//   )
// }
