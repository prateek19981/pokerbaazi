// import * as React from 'react'
// import {
//   TouchableOpacity,
//   View,
//   Text,
//   Animated,
//   FlatList,
//   ActivityIndicator,
//   Platform,
// } from 'react-native'
// import Modal from 'react-native-modal'
// import { observer, useObserver } from 'mobx-react-lite'
// import { lobbyCashGamesModalStyles as styles } from './lobby-cash-games-modal.styles'
// import { LobbyCashGamesModalProps } from './lobby-cash-games-modal.props'
// import Presets from './lobby-cash-games-modal.presets'
// import { useEffect, useState } from 'react'
// import CrossIcon from './assets/cross-icon.svg'
// import BlindsIcon from './assets/blinds-icon.svg'
// import PlayerLogo from './assets/player-logo-icon.svg'
// import StakesIcon from './assets/stakes-icon.svg'
// import Anonymous from './assets/anonymous-available-icon.svg'
// import Features from './assets/features-icon.svg'
// import Rit from './assets/rit-icon.svg'
// import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
// import { InternetConnectionErrorState } from '../../../components/internet-connection-error-state/internet-connection-error-state'
// import NetInfo from '@react-native-community/netinfo'
// import { useIsFocused, useNavigation } from '@react-navigation/native'
// import { TouchableCard } from '../../../components/touchable-card/touchable-card'
// import { useStores } from '../../../models/root-store'
// import { applySnapshot } from 'mobx-state-tree'
// import { useSafeAreaInsets } from 'react-native-safe-area-context'
// import { convertNumberToCommasKLC } from '../../../utils/klc-converter'
// // TODO: Take this from model
// const defaultFilters = ['Heads Up', 'Run it twice', 'Hide full tables']
//
// export const LobbyCashGamesModal: React.FunctionComponent<LobbyCashGamesModalProps> = observer(
//   props => {
//     const navigation = useNavigation()
//
//     const item = props.route.params.item
//     const visible = props.route.params.visible
//     const filters = defaultFilters // props.route.params.filters
//     const { gamesTableStore, lobbyCashGamesStore, lobbyCashGamesTableStore } = useStores()
//     const badgeColors = item && item.gameId && Presets[item.gameId]
//     const scrollViewRef = React.useRef(null)
//     const [scrollOffset, setScrollOffset] = useState(null)
//     // const [isVisible, setIsVisible] = useState(visible)
//     const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
//     const isFocused = useIsFocused()
//     const insets = useSafeAreaInsets()
//     const marginToAdd = Platform.OS === 'ios' ? 0 : insets.top
//
//     const getConnectionStatus = () => {
//       NetInfo.fetch().then(state => {
//         setInternetConnectionStatus(!state.isConnected)
//       })
//     }
//
//     const handleOnScroll = event => {
//       setScrollOffset(event.nativeEvent.contentOffset.y)
//     }
//
//     const handleScrollTo = p => {
//       if (scrollViewRef.current) {
//         scrollViewRef.current.scrollToOffset({ animated: true, offset: p.y })
//       }
//     }
//     useEffect(() => {
//       if (isFocused) {
//         NetInfo.fetch().then(state => {
//           setInternetConnectionStatus(!state.isConnected)
//         })
//       }
//     }, [isFocused])
//
//     // useEffect(() => {
//     //   NetInfo.fetch().then(state => {
//     //     setInternetConnectionStatus(!state.isConnected)
//     //   })
//     // }, [isVisible])
//
//     useEffect(() => {
//       lobbyCashGamesTableStore
//         .fetchTableList(item.gameId, 1, item.coinType, item.bigBlind)
//         .then(() => {
//           // setTables(lobbyCashGamesTableStore.list)
//         })
//         .catch(err => {
//           console.error(err)
//         })
//     }, [])
//     const ANIMATION_DURATION = 250
//     const buttons = filters.map(() => ({
//       check: useState(false),
//       value: useState(new Animated.Value(0)),
//     }))
//
//     const [listData, setCurrentList] = useState(item)
//     const [cardHorizontalShift, setCardHorizontalShift] = useState(new Animated.Value(1))
//     const [height, setHeight] = useState(null)
//
//     const _renderListItem = ({ item, index }) => {
//       const averageStackValue = item.averageStack
//       const runItTwice = item.runItTwice
//       const currentPlayersCount = item.currentPlayersCount
//       const maxPlayersCount = item.maxPlayersCount
//       const numberOfTables = item.numOfTables
//       const isAnonymous = item.isAnonymous
//       const straddle = item.straddle
//       // const iconTitle = 'Anonymous'
//       // const icon = 'anonymous'
//       const iconTitle = isAnonymous && 'Anonymous'
//       const icon = isAnonymous && 'anonymous'
//       const translateX = cardHorizontalShift.interpolate({
//         inputRange: [0, 1],
//         outputRange: [1000, 0],
//       })
//
//       return (
//         <TouchableCard
//           onCardPress={async () => {
//             gamesTableStore.getRoomDetails(
//               item.roomId,
//               item.tournamentId,
//               item.serverId,
//               item.gameType,
//             )
//             await gamesTableStore.responseHandler()
//             await gamesTableStore.initRequest({})
//             navigation.navigate('GamesTable')
//             // setIsVisible(false)
//           }}
//           style={{ borderBottomWidth: 0.5, borderColor: '#A7A7A7' }}
//         >
//           <View style={styles.CardContainer}>
//             <View style={styles.TableDetailsContainer}>
//               <Text style={styles.TableDetails}>{convertNumberToCommasKLC(Math.floor(averageStackValue), false, false, false)}</Text>
//               <Text style={styles.TableDetailsValues}>Avg Stack</Text>
//             </View>
//             {/* <View style={styles.TableDetailsContainer}> */}
//             {/*  <View style={styles.TableContentIcon}> */}
//             {/*    <Rit /> */}
//             {/*  </View> */}
//             {/*  <Text style={[styles.TableDetailsValues, { marginTop: 2 }]}>Run it Twice</Text> */}
//             {/* </View> */}
//             <View style={styles.TableDetailsContainer}>
//               <View style={styles.TableContentIcon}>
//                 {icon === 'anonymous' && <Anonymous height={17} width={16} />}
//                 {icon === 'features' && <Features />}
//               </View>
//               <Text style={[styles.TableDetailsValues, { marginTop: -2 }]}>{iconTitle}</Text>
//             </View>
//             <View style={styles.TableDetailsContainer}>
//               <Text style={styles.TableDetails}>
//                 {item && currentPlayersCount}/{item && maxPlayersCount}
//               </Text>
//               <Text style={styles.TableDetailsValues}>Players</Text>
//             </View>
//             <View style={[styles.TableDetailsContainer, { justifyContent: 'center' }]}>
//               <View
//                 style={styles.Arrow}
//                 onStartShouldSetResponder={() => {
//                   return true
//                 }}
//               />
//             </View>
//           </View>
//         </TouchableCard>
//       )
//     }
//     const handleModalClose = () => {
//       // setShowModal(false)
//       applySnapshot(lobbyCashGamesTableStore, {
//         list: [],
//         time: null,
//         wait: false,
//       })
//       navigation.goBack()
//     }
//     return useObserver(() => (
//       <View
//         style={[
//           styles.ModalStyle,
//           { marginTop: marginToAdd, backgroundColor: 'transparent', zIndex: 3 },
//         ]}
//       >
//         {/* <TouchableOpacity */}
//         {/*  style={styles.CloseButtonContainer} */}
//         {/*  hitSlop={{ top: 20, bottom: 20, left: 50, right: 50 }} */}
//         {/*  onPress={handleModalClose} */}
//         {/* /> */}
//
//         <View style={styles.ModalContainer}>
//           <View style={styles.ModalWrapper}>
//             {/* <View style={[styles.GameVariantBadge, badgeColors]}> */}
//             {/*  <Text */}
//             {/*    style={styles.GameVariantContent}>{item && item.gameVariant && item.gameVariant.toUpperCase()}</Text> */}
//             {/* </View> */}
//             <View style={styles.ModalHeaderContainer}>
//               <View style={styles.ModalHeaderContent}>
//                 <View style={styles.ModalHeaderContentValues}>
//                   <BlindsIcon height={18} width={18} />
//                   <Text style={styles.ContentValue}>
//                     {item && convertNumberToCommasKLC(item.smallBlind, true, false, false)}/{item && convertNumberToCommasKLC(item.bigBlind, true, false, false)}
//                   </Text>
//                 </View>
//                 <Text style={styles.ContentText}>Blinds</Text>
//               </View>
//               <View style={styles.ModalHeaderContent}>
//                 <View style={styles.ModalHeaderContentValues}>
//                   <PlayerLogo height={18} width={18} />
//                   <Text style={styles.ContentValue}>
//                     {item && item.playersCount}
//                     {item && item.playersCount > 0 && '+'}
//                   </Text>
//                 </View>
//                 <Text style={styles.ContentText}>Playing</Text>
//               </View>
//               <View style={styles.ModalHeaderContent}>
//                 <View style={styles.ModalHeaderContentValues}>
//                   <StakesIcon height={18} width={18}/>
//                   <Text
//                     style={styles.ContentValue}>{item && convertNumberToCommasKLC(item.minBuyIn, true, false, false)}</Text>
//                 </View>
//                 <Text style={[styles.ContentText, { alignSelf: 'flex-end' }]}>Min Buy-in</Text>
//               </View>
//             </View>
//             {!internetConnectionStatus ? (
//               <>
//                 <View style={styles.FilterButtonContainer}>
//                   {filters.map((title, index) => {
//                     const titleColor = buttons[index].value[0].interpolate({
//                       inputRange: [0, 1],
//                       outputRange: [styles.ButtonTitle.color, styles.ButtonTitleChecked.color],
//                     })
//
//                     const backgroundColor = buttons[index].value[0].interpolate({
//                       inputRange: [0, 1],
//                       outputRange: [
//                         styles.ButtonBackground.backgroundColor,
//                         styles.ButtonBackgroundChecked.backgroundColor,
//                       ],
//                     })
//
//                     const borderColor = buttons[index].value[0].interpolate({
//                       inputRange: [0, 1],
//                       outputRange: [
//                         styles.ButtonBorder.borderColor,
//                         styles.ButtonBorderChecked.borderColor,
//                       ],
//                     })
//
//                     const iconWidth = buttons[index].value[0].interpolate({
//                       inputRange: [0, 1],
//                       outputRange: [0, 12 + 4],
//                     })
//
//                     const iconOpacity = buttons[index].value[0]
//
//                     const iconScale = buttons[index].value[0]
//
//                     const iconContainerStyle = {
//                       width: iconWidth,
//                       opacity: iconOpacity,
//                       transform: [{ scale: iconScale }],
//                     }
//
//                     const handleFilterButtonPress = () => {
//                       Animated.timing(buttons[index].value[0], {
//                         duration: ANIMATION_DURATION,
//                         useNativeDriver: false,
//                         toValue: buttons[index].check[0] ? 0 : 1,
//                       }).start()
//                       buttons[index].check[1](v => !v)
//                     }
//                     return (
//                       <TouchableOpacity
//                         key={'button-' + index}
//                         style={styles.ButtonContainer}
//                         activeOpacity={0.75}
//                         onPress={() => setTimeout(handleFilterButtonPress, 0)}
//                       >
//                         <Animated.View style={styles.ButtonBackground}>
//                           <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
//                             <Animated.Text style={[styles.ButtonTitle, { color: titleColor }]}>
//                               {title}
//                             </Animated.Text>
//                             <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
//                               <CrossIcon height={12} width={12} style={styles.Icon} />
//                             </Animated.View>
//                           </Animated.View>
//                         </Animated.View>
//                       </TouchableOpacity>
//                     )
//                   })}
//                 </View>
//
//                 <View style={styles.TablesTextContainer}>
//                 {
//                   !lobbyCashGamesTableStore.wait &&
//                   (<Text style={styles.TablesText}>
//                     {lobbyCashGamesTableStore.list.length} tables running
//                   </Text>)
//                 }
//                 </View>
//                 <View style={styles.FlatListContainer}>
//                   {lobbyCashGamesTableStore.wait ? (
//                     <ActivityIndicator
//                       size="large"
//                       animating={lobbyCashGamesTableStore.wait}
//                       color="#414141"
//                     />
//                   ) : (
//                     <>
//                       <Svg style={styles.Gradient} pointerEvents="none">
//                         <Defs>
//                           <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
//                             <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
//                             <Stop offset="1" stopColor="#ffffff" stopOpacity="0" />
//                           </LinearGradient>
//                         </Defs>
//                         <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
//                       </Svg>
//                       <View>
//                         <FlatList
//                           ref={scrollViewRef}
//                           onScroll={handleOnScroll}
//                           onLayout={event => setHeight(event.nativeEvent.layout.height)}
//                           data={lobbyCashGamesTableStore.list}
//                           bounces={true}
//                           scrollEnabled={!lobbyCashGamesTableStore.wait}
//                           overScrollMode={'always'}
//                           renderItem={_renderListItem}
//                           ListHeaderComponent={() => (
//                             <View
//                               style={{ height: 5, borderBottomWidth: 3, borderColor: '#A7A7A7' }}
//                             />
//                           )}
//                           ListHeaderComponentStyle={{}}
//                           keyExtractor={item => item.id.toString()}
//                           extraData={listData}
//                         />
//                       </View>
//                     </>
//                   )}
//                 </View>
//               </>
//             ) : (
//               <InternetConnectionErrorState connectionStatus={getConnectionStatus} />
//             )}
//           </View>
//         </View>
//       </View>
//     ))
//   },
// )
