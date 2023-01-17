import React, { useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomPressable, CustomTouchableOpacity } from '@components'
import { Icon, useTheme } from '@theme'
import { deeplinkNavigate, Device } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './home-navigation-modal.styles'
import { BlurView } from '@react-native-community/blur'

export interface ModalProps {
  activeRoute?: string
  route?: any
}

const CustomBlurView = Device.isIOS ? BlurView : View

// const routes = [
//   { routeName: 'Home', navigateTo: 'LobbyNavigator', params: { } },
//   { routeName: 'Cash Games', navigateTo: 'HomeCashGames', params: { gameListType: GAME_LIST_TYPE.CASH_GAME } },
//   { routeName: 'All-in or Fold', navigateTo: 'HomeCashGames', itemKey: "AOF", params: { gameListType: GAME_LIST_TYPE.All_IN_OR_FOLD } },
//   { routeName: 'Tournaments', navigateTo: 'HomeTourney', params: { } },
//   { routeName: 'Sit & Go', navigateTo: 'HomeSitAndGo', params: { } },
//   { routeName: 'Freerolls & Practice', navigateTo: 'HomePracticeGames', params: { } },
//   { routeName: 'Private Tables', navigateTo: 'HomePrivateGames', params: { } },
// ]

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(props => {
  const navigation: any = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const appAllGamesBanners = store.AppConfigStore.appAllGames

  const onPress = useRef((item) => {
    navigation.goBack()
    deeplinkNavigate(navigation, item, store, 'HomeNavigationModal')
  }).current

  const renderItem = useCallback(({ item }) => {

    return (
      <CustomPressable useRn={true} style={styles.GameTypeImageContainer} onPress={() => { onPress(item) }}>
        <CustomImage source={{ uri: item.imageUri }} style={styles.GameTypeImage} />
      </CustomPressable>
    )
  }, [])

  return (
    <CustomBlurView blurAmount={isDark ? 10 : 16} blurType={isDark ? 'dark' : 'light'} style={[styles.Container, Device.isAndroid && styles.ContainerAndroid]}>
      <CustomPressable animated={false} onPress={navigation.goBack}>
        <View style={styles.contentWrapper} >
          <View style={styles.ContentContainer}>
            <FlatList
              data={appAllGamesBanners}
              renderItem={renderItem}
              numColumns={2}
            />
            <CustomTouchableOpacity onPress={() => { navigation.goBack() }} style={styles.CrossIconStyle}>
              <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} />
            </CustomTouchableOpacity>
          </View>
        </View>
      </CustomPressable>
    </CustomBlurView>
  )
})
