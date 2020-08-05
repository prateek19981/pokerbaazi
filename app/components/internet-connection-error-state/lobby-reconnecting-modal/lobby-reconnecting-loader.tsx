// import * as React from 'react'
// import { View, Text, Image, ActivityIndicator } from 'react-native'
// // import { useObserver } from 'mobx-react-lite'
// import { lobbyReconnectingLoaderStyles as styles } from './lobby-reconnecting-loader.styles'
// import Modal from 'react-native-modal'
//
// export interface LobbyReconnectingLoaderProps {
//   visible?: boolean
// }
//
// /**
//  * React.FunctionComponent for your hook(s) needs
//  *
//  * Component description here for TypeScript tips.
//  */
// export const LobbyReconnectingLoader: React.FunctionComponent<LobbyReconnectingLoaderProps> = props => {
//   // const { someStore } = useStores()
//   const { visible } = props
//
//   return (
//     <Modal
//       isVisible={visible}
//       animationIn="fadeIn"
//       animationOut="fadeOut"
//       coverScreen={false}
//       // animationOutTiming={300}
//       backdropOpacity={0.95}
//       backdropColor={'#0000008B'}
//       hideModalContentWhileAnimating={true}
//     >
//       <View style={styles.ParentView}>
//         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//           <Image style={styles.PokerBaaziImage} source={require('../assets/pokerbaazi-logo.png')} />
//           <Text style={styles.logoText}>PokerBaazi.com</Text>
//           {/*Superscript*/}
//           <Text style={styles.logoSuperscriptText}>TM</Text>
//         </View>
//         <ActivityIndicator hidesWhenStopped={visible} color={'#FFFFFF'} size={46} />
//         <Text style={styles.LoadingText}>Reconnecting...</Text>
//       </View>
//     </Modal>
//   )
// }
