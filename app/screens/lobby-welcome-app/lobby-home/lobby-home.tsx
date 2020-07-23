// import * as React from 'react'
// // import { observer } from 'mobx-react-lite'
// import { Animated, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
// import styles from '../lobby-welcome.styles'
// import Svg, { Ellipse } from 'react-native-svg'
// import { LobbyHeader, LobbyMainCarousel, LobbyTinyCarousel } from '../../../components'
// import { UserInformationStore } from '../../../models/user-info'
// import { Color } from '../../../utils/colors'
// import { useEffect } from 'react'
// import { lobbyGamesHeaderStyles as modalStyles } from '../../../components/lobby-games-header/lobby-games-header.styles'
// import WalletIcon from '../../../components/lobby-header/assets/wallet-icon.svg'
// import NotificationsIcon from '../../../components/lobby-header/assets/notifications-icon.svg'
// import { lobbyHeaderStyles } from '../../../components/lobby-header/lobby-header.styles'
// import images from '../../game-table/assets'
// import { DrawerActions, useNavigation } from '@react-navigation/native'
// import { useStores } from '../../../models/root-store'
//
// export interface LobbyHomeProps {
//   toggleToolTip?: () => void
//   toolTip?: boolean
// }
//
// const getUserAvatarSource = themeEngineObject => {
//   let source = images.avatar
//   if (themeEngineObject) {
//     const imageNumber = themeEngineObject.avatarImage
//     const indexAvatar = imageNumber % 9
//     source = images[`avatar${indexAvatar || 1}`]
//   }
//   return source
// }
//
// const data = UserInformationStore.getUserInfo()
// export const LobbyHome: React.FunctionComponent<LobbyHomeProps> = props => {
//   // const footerHeight = 50 + (insets.bottom === 0 ? 12 : 0)
//   const { loginStore } = useStores()
//   const navigation = useNavigation()
//   const navigateToDrawer = () => {
//     // navigation.navigate('DrawerNavigation')
//     navigation.dispatch(DrawerActions.openDrawer())
//   }
//
//   useEffect(() => {
//     // navigation.setOptions({ toggleDropDown: infoActionMethod, toggleModal: blurModalToggle })
//     navigation.setOptions({
//       headerLeft: () => (
//         <TouchableOpacity
//           activeOpacity={0.6}
//           style={lobbyHeaderStyles.UserProfileContainer}
//           onPress={navigateToDrawer}
//         >
//           <Animated.View style={[lobbyHeaderStyles.UserAvatarContainer]}>
//             <Image
//               style={lobbyHeaderStyles.UserAvatarContainer}
//               source={getUserAvatarSource(loginStore.themeEngineObject)}
//             />
//             {/* <UserAvatarUri/> */}
//           </Animated.View>
//         </TouchableOpacity>
//       ),
//       headerRight: () => (
//         <View style={lobbyHeaderStyles.ActionsContainer}>
//           {/* <TouchableOpacity style={styles.IconStyle} hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}> */}
//           {/*  <QuestionIcon /> */}
//           {/* </TouchableOpacity> */}
//           <TouchableOpacity
//             activeOpacity={0.6}
//             style={lobbyHeaderStyles.IconStyle}
//             hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
//           >
//             <WalletIcon />
//           </TouchableOpacity>
//           <TouchableOpacity
//             activeOpacity={0.6}
//             style={lobbyHeaderStyles.IconStyle}
//             hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
//           >
//             <NotificationsIcon />
//             {<View style={lobbyHeaderStyles.NoticeBadge} />}
//           </TouchableOpacity>
//         </View>
//       ),
//     })
//   })
//
//   return (
//     <>
//       <View style={styles.Root}>
//         <Svg height="160" width="100%" style={{ marginTop: -80 }}>
//           <Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={Color.BLUE_04} />
//         </Svg>
//         <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04} />
//         {/*<LobbyHeader*/}
//         {/*  showNotifications={true}*/}
//         {/*  userAvatarId={data[0].avatarId}*/}
//         {/*  userNickname={data[0].userNickname}*/}
//         {/*  userBalance={data[0].userBalance}*/}
//         {/*  style={[*/}
//         {/*    styles.LobbyHeader,*/}
//         {/*    {*/}
//         {/*      top: -110,*/}
//         {/*      paddingHorizontal: 25,*/}
//         {/*    },*/}
//         {/*  ]}*/}
//         {/*  // eslint-disable-next-line @typescript-eslint/no-empty-function*/}
//         {/*  onAddBalance={() => {}}*/}
//         {/*/>*/}
//         <View style={{ justifyContent: 'space-around', flex: 1 }}>
//           <View style={{ height: 140, marginTop: -40, justifyContent: 'flex-start' }}>
//             <LobbyTinyCarousel
//               style={{
//                 height: 120,
//                 alignSelf: 'center',
//                 // position: 'absolute',
//                 // top: -69,
//                 // marginBottom: -100,
//               }}
//             />
//           </View>
//           <View style={{ alignSelf: 'center', justifyContent: 'center' }}>
//             <LobbyMainCarousel
//               actionMethod={() => props.toggleToolTip()}
//               toolTip={props.toolTip}
//               style={{ marginTop: 10 }}
//             />
//           </View>
//         </View>
//       </View>
//     </>
//   )
// }
