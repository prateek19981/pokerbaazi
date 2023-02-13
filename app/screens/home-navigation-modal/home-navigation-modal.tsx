import React, { useCallback, useEffect, useRef } from 'react'
import { Animated, FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomPressable, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'
import { deeplinkNavigate, Device } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './home-navigation-modal.styles'
import { BlurView } from '@react-native-community/blur'

export interface ModalProps {
  activeRoute?: string
  route?: any
}

const CustomBlurView = Device.isIOS ? BlurView : View

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(() => {
  const navigation: any = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const appAllGamesBanners = store.AppConfigStore.appAllGames
  const animatedValue = useRef(new Animated.Value(0)).current

  const onPress = useRef((item) => {
    navigation.goBack(null)
    deeplinkNavigate(navigation, item, store, 'HomeNavigationModal')
  }).current

  const goBackHandler = () => {
    navigation.goBack(null)
  }
  const goBackHandlerCross = () => {
    navigation.goBack(null)
  }

  const renderItem = useCallback(({ item }) => {

    return (
      <CustomPressable useRn={true} style={[styles.GameTypeImageContainer, { transform: [{ scale: animatedValue }], opacity: animatedValue }]} onPress={() => { onPress(item) }}>
        <CustomImage source={{ uri: item.imageUri }} style={styles.GameTypeImage} />
      </CustomPressable>
    )
  }, [])

  const animation = useRef(Animated.spring(animatedValue, {
    toValue: 1,
    useNativeDriver: true,
    bounciness: 10,
  })).current

  useEffect(() => {
    animation.start()
  }, [])

  const ListFooter = () => (
    <CustomTouchableOpacity onPress={goBackHandlerCross} style={styles.CrossIconStyle}>
      <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  return (
    <CustomBlurView blurAmount={isDark ? 10 : 16} blurType={isDark ? 'dark' : 'light'} style={[styles.Container, Device.isAndroid && styles.ContainerAndroid]}>
      <CustomPressable animated={false} onPress={goBackHandler} style={styles.ContentWrapper}>
        <FlatList
          data={appAllGamesBanners?.length ? appAllGamesBanners : []}
          renderItem={renderItem}
          numColumns={2}
          ListFooterComponent={ListFooter}
          contentContainerStyle={styles.FlatListContainer}
        />
      </CustomPressable>
    </CustomBlurView>
  )
})
