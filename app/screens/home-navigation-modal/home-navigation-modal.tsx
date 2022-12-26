import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { colors, Icon } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
import { AudioPlayer } from '@utils'
import { useStores } from '@models'

import { styles } from './home-navigation-modal.styles'

export interface ModalProps {
  activeRoute?: string
  route?: any
}

const routes = [
  { routeName: 'Home', navigateTo: 'LobbyNavigator', params: { } },
  { routeName: 'Cash Games', navigateTo: 'HomeCashGames', params: { gameListType: GAME_LIST_TYPE.CASH_GAME } },
  { routeName: 'All-in or Fold', navigateTo: 'HomeCashGames', itemKey: "AOF", params: { gameListType: GAME_LIST_TYPE.All_IN_OR_FOLD } },
  { routeName: 'Tournaments', navigateTo: 'HomeTourney', params: { } },
  { routeName: 'Sit & Go', navigateTo: 'HomeSitAndGo', params: { } },
  { routeName: 'Freerolls & Practice', navigateTo: 'HomePracticeGames', params: { } },
  { routeName: 'Private Tables', navigateTo: 'HomePrivateGames', params: { } },
]

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(props => {
  const navigation: any = useNavigation()
  const store = useStores()
  const { activeRoute = 'GuestLoginMobileNumber' } = props.route?.params || {}

  const handleNavigate = (item) => {
    AudioPlayer.playClickSound()
    if (item.routeName === activeRoute) {
      navigation.goBack()
      return
    }
    if (item.routeName === 'Home') {
      navigation.navigate(item.navigateTo)
    } else {
      navigation.goBack()
      activeRoute === item.routeName ? navigation.navigate(item.navigateTo, item.params) : navigation.replace(item.navigateTo, item.params)
    }
  }

  const filteredRoutes = store.AppStaticConfigStore.allinOrFoldGameConfig.allinOrFoldGameEnabled ? routes : routes.filter(route => route.routeName !== "All-in or Fold")

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity activeOpacity={1} onPress={navigation.goBack}>
        <View style={styles.contentWrapper} >
          <View style={styles.ContentContainer}>
            {filteredRoutes.map((item, index) => (
              <CustomTouchableOpacity key={index} onPress={() => handleNavigate(item)}>
                <CustomText style={[styles.Text, activeRoute === item.routeName && styles.ActiveText]}>{item.routeName}</CustomText>
              </CustomTouchableOpacity>
            ))}
            <CustomTouchableOpacity onPress={() => { navigation.goBack() }} style={styles.CrossIconStyle}>
              <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} />
            </CustomTouchableOpacity>
          </View>
        </View>
      </CustomTouchableOpacity>
    </View>
  )
})
