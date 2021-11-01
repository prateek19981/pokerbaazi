import * as React from 'react'
import { Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { colors, Icon } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
import { config } from '@config'

import { styles } from './home-navigation-modal.styles'

export interface ModalProps {
  activeRoute?: string
  route?: any
}

const routes = [
  { routeName: 'Home', navigateTo: 'LobbyNavigator', params: { } },
  { routeName: 'Cash Games', navigateTo: 'HomeCashGames', params: { gameListType: GAME_LIST_TYPE.CASH_GAME } },
  { routeName: 'Tournaments', navigateTo: 'HomeTourney', params: { } },
  { routeName: 'Sit & Go', navigateTo: 'HomeSitAndGo', params: { } },
  { routeName: 'Freerolls & Practice', navigateTo: 'HomePracticeGames', params: { } },
  { routeName: 'Private Tables', navigateTo: 'HomePrivateGames', params: { } },
]

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(props => {
  const navigation: any = useNavigation()
  const { activeRoute = 'GuestLoginMobileNumber' } = props.route?.params

  const handleNavigate = (item) => {
    if (item.routeName === 'Home') {
      navigation.navigate(item.navigateTo)
    } else {
      navigation.goBack()
      activeRoute === item.routeName ? navigation.navigate(item.navigateTo, item.params) : navigation.replace(item.navigateTo, item.params)
    }
  }

  return (
    <View style={styles.Container}>
      <TouchableWithoutFeedback onPress={() => { navigation.goBack() }}>
        <View style={styles.contentWrapper} >
          <View style={styles.ContentContainer}>
            {routes.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleNavigate(item)}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              >
                <Text style={[styles.Text, activeRoute === item.routeName && styles.ActiveText]}>{item.routeName}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => { navigation.goBack() }} style={styles.CrossIconStyle} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
              <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  )
})
