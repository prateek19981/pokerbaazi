import * as React from 'react'
import { Text, TouchableOpacity, View, TouchableWithoutFeedback } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { styles } from './home-navigation-modal.styles'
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
    <View style={styles.Container}>
      <TouchableWithoutFeedback onPress={() => { navigation.goBack() }}>
        <View style={styles.ContentContainer}>
          <TouchableOpacity
            onPress={() => { navigation.navigate('LobbyNavigator') }}
            activeOpacity={0.6}
          >
            <Text style={styles.Text}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {
            navigation.goBack()
            activeRoute === 'Cash Games' ? navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame }) : navigation.replace('HomeCashGames', { gameListType: GameListType.cashGame })
          }} activeOpacity={0.6}
          >
            <Text style={[styles.Text, activeRoute === 'Cash Games' && styles.ActiveText]}>Cash Games</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {
            navigation.goBack()
            activeRoute === 'Tournaments' ? navigation.navigate('HomeTourney') : navigation.replace('HomeTourney')
          }} activeOpacity={0.6}
          >
            <Text style = {[styles.Text, activeRoute === 'Tournaments' && styles.ActiveText]} >Tournaments</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack()
              activeRoute === 'Freerolls & Practice' ? navigation.navigate('HomePracticeGames') : navigation.replace('HomePracticeGames')
            }} activeOpacity={0.6}
          >
            <Text style={[styles.Text, activeRoute === 'Freerolls & Practice' && styles.ActiveText]}>Freerolls & Practice</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack()
              activeRoute === 'Private Tables' ? navigation.navigate('HomePrivateGames') : navigation.replace('HomePrivateGames')
            }} activeOpacity={0.6}
          >
            <Text style={[styles.Text, activeRoute === 'Private Tables' && styles.ActiveText]}>Private Tables</Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
      <TouchableOpacity onPress={() => { navigation.goBack() }} style={styles.CrossIconStyle} activeOpacity={0.6}>
        <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} style={styles.CrossIconStyle}/>
      </TouchableOpacity>
    </View>
  )
})
