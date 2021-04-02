import * as React from 'react'
import { Text, TouchableOpacity, View, TouchableWithoutFeedback } from 'react-native'

import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { styles } from './home-navigation-modal.styles'
import { BlurView } from 'expo-blur'
import { colors, Icon } from '@theme'
import { GameListType } from '../../models/constants'

export interface ModalProps {
  activeRoute?: string
  route?: any
}

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(props => {
  const navigation: any = useNavigation()
  const { activeRoute = 'GuestLoginCredentials' } = props.route?.params

  return (
    <BlurView tint={'dark'} intensity={80} style={styles.Container}>
      <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
        <View style={styles.ContentContainer}>
          <View style={styles.ContentWrapper}>
            <TouchableOpacity onPress={() => navigation.navigate('LobbyNavigator')}>
              <Text style={styles.Text}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              navigation.goBack()
              activeRoute === 'Cash Games' ? navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame }) : navigation.replace('HomeCashGames', { gameListType: GameListType.cashGame })
            }}>
              <Text style={[styles.Text, activeRoute === 'Cash Games' && styles.ActiveText]}>Cash Games</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              navigation.goBack()
              activeRoute === 'Tournaments' ? navigation.navigate('HomeTourney') : navigation.replace('HomeTourney')
            }}>
              <Text style = {[styles.Text, activeRoute === 'Tournaments' && styles.ActiveText]} >Tournaments</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity> */}
            {/*   <Text style={styles.Text}>OFC</Text> */}
            {/* </TouchableOpacity> */}
            <TouchableOpacity
              onPress={() => {
                navigation.goBack()
                activeRoute === 'Freerolls & Practice' ? navigation.navigate('HomePracticeGames') : navigation.replace('HomePracticeGames')
              }}>
              <Text style={[styles.Text, activeRoute === 'Freerolls & Practice' && styles.ActiveText]}>Freerolls & Practice</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                navigation.goBack()
                activeRoute === 'Private Tables' ? navigation.navigate('HomePrivateGames') : navigation.replace('HomePrivateGames')
              }}>
              <Text style={[styles.Text, activeRoute === 'Private Tables' && styles.ActiveText]}>Private Tables</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity> */}
            {/*   <Text style={styles.Text}>Sit & Go</Text> */}
            {/* </TouchableOpacity> */}
          </View>
        </View>
      </TouchableWithoutFeedback>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.CrossIconStyle}>
        <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} style={styles.CrossIconStyle}/>
      </TouchableOpacity>
    </BlurView>
  )
})
