import React, { useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { AnimationType, CustomImage, CustomPressable, CustomTouchableOpacity, Icon } from '@components'
import { colors, useTheme } from '@theme'
import { deeplinkNavigate, Device } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './home-navigation-modal.styles'
import { BlurView } from '@react-native-community/blur'
import { FlipInEasyX } from 'react-native-reanimated'

export interface ModalProps {
  activeRoute?: string
  route?: any
}

const CustomBlurView = Device.isIOS ? BlurView : View

const ListFooter = ({ styles, onPress }) => (
  <CustomTouchableOpacity onPress={onPress} style={styles.CrossIconStyle}>
    <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} />
  </CustomTouchableOpacity>
)

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(() => {
  const navigation: any = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const appAllGamesBanners = store.AppConfigStore.appAllGames

  const goBackHandler = useRef(() => {
    navigation.goBack(null)
  }).current

  const onPress = useRef((item) => {
    goBackHandler()
    deeplinkNavigate(navigation, item, store, 'HomeNavigationModal')
  }).current

  const renderItem = useCallback(({ item }) => {
    return (
      <CustomPressable
        testID={`HOME_NAVIGATION_MODAL_${item.redirectionParams.gameType}`}
        entering={FlipInEasyX}
        exiting={null}
        useRn={false}
        animationType={AnimationType.OPACITY}
        style={styles.GameTypeImageContainer}
        onPressIn={() => { onPress(item) }}
      >
        <CustomImage source={{ uri: item.imageUri }} style={styles.GameTypeImage} />
      </CustomPressable>
    )
  }, [])

  return (
    <CustomBlurView blurAmount={isDark ? 10 : 16} blurType={isDark ? 'dark' : 'light'} style={[styles.Container, Device.isAndroid && styles.ContainerAndroid]}>
      <CustomPressable animated={false} onPress={goBackHandler} style={styles.ContentWrapper}>
        <FlatList
          data={appAllGamesBanners?.length ? appAllGamesBanners : []}
          renderItem={renderItem}
          numColumns={2}
          ListFooterComponent={<ListFooter styles={styles} onPress={goBackHandler} />}
          contentContainerStyle={styles.FlatListContainer}
        />
      </CustomPressable>
    </CustomBlurView>
  )
})
