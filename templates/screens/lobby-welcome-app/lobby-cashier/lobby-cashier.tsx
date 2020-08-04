// import * as React from 'react'
// // import { observer } from 'mobx-react-lite'
// import {
//   StatusBar,
//   View,
//   Text,
//   ScrollView,
//   Image,
//   TouchableOpacity,
//   Dimensions,
//   Animated,
// } from 'react-native'
// import styles from './lobby-cashier.styles'
// import card-view from 'react-native-cardview'
// import InfoIcon from './assets/info-icon.svg'
// import PokerChip from './assets/poker-chip.svg'
// import TransactionIcon from './assets/transaction-icon.svg'
// import OfferIcon from './assets/offer-icon.svg'
// import LockIcon from './assets/lock-icon.svg'
// import ProfileIcon from './assets/avatar-icon.svg'
// import { TouchableFont } from '../../../components/'
// import { useNavigation } from '@react-navigation/native'
// import { TouchableCard } from '../../../components/touchable-card/touchable-card'
// import { Color } from '../../../utils/colors'
// import { useEffect } from 'react'
// import { lobbyHeaderStyles } from '../../../components/lobby-header/lobby-header.styles'
// import WalletIcon from '../../../components/lobby-header/assets/wallet-icon.svg'
// import NotificationsIcon from '../../../components/lobby-header/assets/notifications-icon.svg'
//
// export interface LobbyCashierProps {}
//
// export const LobbyCashier: React.FunctionComponent<LobbyCashierProps> = props => {
//   // let headerHeight = 60 + insets.top
//   // const windowHeight = Dimensions.get('window').height
//   // if (windowHeight < 660) {
//   //   headerHeight = 40 + insets.top
//   // }
//
//   const navigation = useNavigation()
//
//   useEffect(() => {
//     // navigation.setOptions({ toggleDropDown: infoActionMethod, toggleModal: blurModalToggle })
//     navigation.setOptions({
//       headerLeft: () => (
//         <TouchableOpacity activeOpacity={0.6}>
//           <ProfileIcon />
//         </TouchableOpacity>
//       ),
//       headerRight: () => (
//         <TouchableOpacity
//           activeOpacity={0.6}
//           style={styles.AddCashButton}
//           onPress={() => {
//             navigation.navigate('AddCash')
//           }}
//         >
//           <Text style={styles.HeaderText}>ADD CASH</Text>
//         </TouchableOpacity>
//       ),
//     })
//   })
//
//   const cashBalanceCardView = () => {
//     return (
//       <card-view
//         style={[styles.card-view, { height: 230 }]}
//         cornerOverlap={true}
//         cornerRadius={8}
//         setClipChildren={true}
//         cardElevation={2}
//         cardMaxElevation={2}
//       >
//         <View style={styles.WithdrawCashView}>
//           <Image source={require('./assets/buyIn/buyIn.png')} />
//           <Text style={styles.GreyStaticText}>Withdrawable</Text>
//           <InfoIcon style={{ marginLeft: 5 }} />
//           <TouchableOpacity
//             activeOpacity={0.6}
//             style={styles.VerifyButton}
//             onPress={() => {
//               navigation.navigate('VerifyAccount')
//             }}
//           >
//             <Text style={styles.VerifyText}>VERIFY NOW</Text>
//           </TouchableOpacity>
//           <View style={{ flex: 1, alignItems: 'flex-end' }}>
//             <Text style={styles.StaticText}>{'\u20B9'}25,568</Text>
//           </View>
//         </View>
//
//         <View style={styles.BonusCashView}>
//           <Image source={require('./assets/buyIn/buyIn.png')} />
//           <Text style={styles.GreyStaticText}>Real Cash bonus</Text>
//           <InfoIcon style={{ marginLeft: 5 }} />
//           <View style={{ flex: 1, alignItems: 'flex-end' }}>
//             <Text style={styles.StaticText}>{'\u20B9'}4,500</Text>
//           </View>
//         </View>
//
//         <View style={styles.SeperatorView} />
//
//         <View style={styles.ButtonContainer}>
//           <card-view
//             style={{ height: 39, backgroundColor: Color.GREEN_22, flex: 0.5, marginRight: 17 }}
//             cornerOverlap={true}
//             cornerRadius={4}
//             setClipChildren={true}
//             cardElevation={2}
//             cardMaxElevation={2}
//           >
//             <TouchableFont
//               onPressRelease={() => {
//                 navigation.navigate('AddCash')
//               }}
//               buttonStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
//               text={'ADD CASH'}
//               textStyle={styles.ButtonText}
//             />
//           </card-view>
//
//           <card-view
//             style={{ height: 39, backgroundColor: Color.BLUE_04, flex: 0.5 }}
//             cornerOverlap={true}
//             cornerRadius={4}
//             setClipChildren={true}
//             cardElevation={2}
//             cardMaxElevation={2}
//           >
//             <TouchableFont
//               onPressRelease={() => {
//                 navigation.navigate('WithDrawal')
//               }}
//               buttonStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
//               text={'WITHDRAW'}
//               textStyle={styles.ButtonText}
//             />
//           </card-view>
//         </View>
//
//         <Text style={styles.GreySubText}>Verify your account before making a withdrawal</Text>
//       </card-view>
//     )
//   }
//
//   const commissionBalanceCardView = () => {
//     return (
//       <card-view
//         style={[styles.card-view, { height: 146 }]}
//         cornerOverlap={true}
//         cornerRadius={8}
//         setClipChildren={true}
//         cardElevation={2}
//         cardMaxElevation={2}
//       >
//         <View style={styles.WithdrawCashView}>
//           <Image source={require('./assets/buyIn/buyIn.png')} />
//           <Text style={styles.GreyStaticText}>With drawable</Text>
//           <InfoIcon style={{ marginLeft: 5 }} />
//           <View style={{ flex: 1, alignItems: 'flex-end' }}>
//             <Text style={styles.StaticText}>{'\u20B9'}14,000</Text>
//           </View>
//         </View>
//
//         <View style={styles.SeperatorView} />
//
//         <View style={styles.ButtonContainer}>
//           <card-view
//             style={{ height: 39, backgroundColor: Color.GREEN_22, flex: 0.5, marginRight: 17 }}
//             cornerOverlap={true}
//             cornerRadius={4}
//             setClipChildren={true}
//             cardElevation={2}
//             cardMaxElevation={2}
//           >
//             <TouchableFont
//               onPressRelease={() => {
//                 navigation.navigate('Transfer')
//               }}
//               buttonStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
//               text={'TRANSFER'}
//               textStyle={styles.ButtonText}
//             />
//             {/* <TouchableOpacity style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//               <Text style={styles.ButtonText}>TRANSFER</Text>
//             </TouchableOpacity> */}
//           </card-view>
//
//           <card-view
//             style={{ height: 39, backgroundColor: Color.BLUE_04, flex: 0.5 }}
//             cornerOverlap={true}
//             cornerRadius={4}
//             setClipChildren={true}
//             cardElevation={2}
//             cardMaxElevation={2}
//           >
//             <TouchableFont
//               onPressRelease={() => {
//                 navigation.navigate('WithDrawal')
//               }}
//               buttonStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
//               text={'WITHDRAW'}
//               textStyle={styles.ButtonText}
//             />
//             {/* <TouchableOpacity style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//               <Text style={styles.ButtonText}>WITHDRAW</Text>
//             </TouchableOpacity> */}
//           </card-view>
//         </View>
//       </card-view>
//     )
//   }
//
//   const transactionCardView = () => {
//     return (
//       <card-view
//         style={[styles.SmallCardView, { height: 66 }]}
//         cornerOverlap={true}
//         cornerRadius={8}
//         setClipChildren={true}
//         cardElevation={2}
//         cardMaxElevation={2}
//       >
//         <TouchableCard
//           style={{ flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 8 }}
//           onCardPress={() => {
//             navigation.navigate('MyTransactions')
//           }}
//         >
//           <TransactionIcon style={{ marginLeft: 16 }} />
//           <View style={{ marginLeft: 10 }}>
//             <Text style={styles.OtherGreyStaticText}>My Transactions</Text>
//             <Text style={styles.OtherGreySubText}>Deposits, Withdrawls, Tax Summaries</Text>
//           </View>
//           <View style={styles.ArrowContainer}>
//             <View style={styles.Arrow} />
//           </View>
//         </TouchableCard>
//       </card-view>
//     )
//   }
//
//   const offersCardView = () => {
//     return (
//       <card-view
//         style={[styles.SmallCardView, { height: 66 }]}
//         cornerOverlap={true}
//         cornerRadius={8}
//         setClipChildren={true}
//         cardElevation={2}
//         cardMaxElevation={2}
//       >
//         <TouchableCard
//           style={{ flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 8 }}
//           onCardPress={() => {
//             navigation.navigate('Offers')
//           }}
//         >
//           <OfferIcon style={{ marginLeft: 16 }} />
//           <View style={{ marginLeft: 10 }}>
//             <Text style={styles.OtherGreyStaticText}>Offers & Promotions</Text>
//             <Text style={styles.OtherGreySubText}>View latest offers and promotions</Text>
//           </View>
//           <View style={styles.ArrowContainer}>
//             <View style={styles.Arrow} />
//           </View>
//         </TouchableCard>
//       </card-view>
//     )
//   }
//
//   const responsibleGamingCardView = () => {
//     return (
//       <card-view
//         style={[styles.SmallCardView, { height: 66 }]}
//         cornerOverlap={true}
//         cornerRadius={8}
//         setClipChildren={true}
//         cardElevation={2}
//         cardMaxElevation={2}
//       >
//         <TouchableCard
//           style={{ flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 8 }}
//           onCardPress={() => {
//             navigation.navigate('ResponsibleGaming')
//           }}
//         >
//           <LockIcon style={{ marginLeft: 16 }} />
//           <View style={{ marginLeft: 10 }}>
//             <Text style={styles.OtherGreyStaticText}>Responsible Gaming</Text>
//             <Text style={styles.OtherGreySubText}>Play responsibly</Text>
//           </View>
//           <View style={styles.ArrowContainer}>
//             <View style={styles.Arrow} />
//           </View>
//         </TouchableCard>
//       </card-view>
//     )
//   }
//
//   return (
//     <View style={[styles.Root, { padding: 0 }]}>
//       <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04} />
//       {/*<View*/}
//       {/*  // style={[*/}
//       {/*  //   styles.CashierHeader,*/}
//       {/*  //   // {*/}
//       {/*  //   //   height: headerHeight,*/}
//       {/*  //   // },*/}
//       {/*  // ]}*/}
//       {/*>*/}
//       {/*  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>*/}
//       {/*    <TouchableOpacity activeOpacity={0.6}>*/}
//       {/*      <ProfileIcon style={{ marginLeft: 18 }} />*/}
//       {/*    </TouchableOpacity>*/}
//       {/*    <TouchableOpacity*/}
//       {/*      activeOpacity={0.6}*/}
//       {/*      style={styles.AddCashButton}*/}
//       {/*      onPress={() => {*/}
//       {/*        navigation.navigate('AddCash')*/}
//       {/*      }}*/}
//       {/*    >*/}
//       {/*      <Text style={styles.HeaderText}>ADD CASH</Text>*/}
//       {/*    </TouchableOpacity>*/}
//       {/*  </View>*/}
//       {/*</View>*/}
//
//       <ScrollView
//         contentContainerStyle={{
//           justifyContent: 'flex-start',
//           marginHorizontal: 15,
//           paddingBottom: 75,
//         }}
//         // bounces={false}
//         overScrollMode={'always'}
//         showsHorizontalScrollIndicator={false}
//       >
//         <View style={styles.CashBalanceHeader}>
//           <View style={{ flex: 0.5, alignItems: 'flex-start' }}>
//             <Text style={styles.StaticText}>Cash Balance</Text>
//           </View>
//           <View style={{ flex: 0.5, alignItems: 'flex-end' }}>
//             <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
//           </View>
//         </View>
//
//         {cashBalanceCardView()}
//
//         <View style={styles.CommissionBalanceHeader}>
//           <View style={{ flex: 0.5, alignItems: 'flex-start' }}>
//             <Text style={styles.StaticText}>Commission Balance</Text>
//           </View>
//           <View style={{ flex: 0.5, alignItems: 'flex-end' }}>
//             <Text style={styles.BalanceText}>{'\u20B9'}14,000</Text>
//           </View>
//         </View>
//
//         {commissionBalanceCardView()}
//
//         <View style={styles.OtherBalancesHeader}>
//           <Text style={styles.StaticText}>Other Balances</Text>
//         </View>
//
//         <card-view
//           style={[styles.SmallCardView, { height: 116 }]}
//           cornerOverlap={true}
//           cornerRadius={8}
//           setClipChildren={true}
//           cardElevation={2}
//           cardMaxElevation={2}
//         >
//           <View style={styles.WithdrawCashView}>
//             <PokerChip />
//             <Text style={styles.GreyStaticText}>Practice Chips</Text>
//             <InfoIcon style={{ marginLeft: 5 }} />
//             <TouchableOpacity activeOpacity={0.6} style={styles.VerifyButton}>
//               <Text style={styles.VerifyText}>CLAIM</Text>
//             </TouchableOpacity>
//             <View style={{ flex: 1, alignItems: 'flex-end' }}>
//               <Text style={styles.StaticText}>25,568</Text>
//             </View>
//           </View>
//
//           <View style={[styles.WithdrawCashView, { marginTop: 29 }]}>
//             <PokerChip />
//             <Text style={styles.GreyStaticText}>Reward Points</Text>
//             <InfoIcon style={{ marginLeft: 5 }} />
//             <TouchableOpacity activeOpacity={0.6} style={styles.VerifyButton}>
//               <Text style={styles.VerifyText}>STORE</Text>
//             </TouchableOpacity>
//             <View style={{ flex: 1, alignItems: 'flex-end' }}>
//               <Text style={styles.StaticText}>25,568</Text>
//             </View>
//           </View>
//         </card-view>
//
//         <View style={styles.OtherBalancesHeader}>
//           <Text style={styles.StaticText}>Others</Text>
//         </View>
//         {transactionCardView()}
//         {offersCardView()}
//         {responsibleGamingCardView()}
//       </ScrollView>
//     </View>
//   )
// }
