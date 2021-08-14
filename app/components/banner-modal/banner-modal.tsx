import React, { FunctionComponent, useRef, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { deeplinkNavigate, TRACK_EVENTS, trackCustomEventHansel } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { CustomImage } from '../custom-image'
import { SwipeModal } from '../swipe-modal'

import { styles } from './banner-modal.styles'

export const BannerModal: FunctionComponent = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const { homeScreenBanner, isVisible } = store.AppBannersStore
  const [imageLoaded, setImageLoaded] = useState(false)
  const bannerState = useRef({ visible: false }).current

  const onLoad = useRef(() => {
    setImageLoaded(true)
  }).current

  const onModalShow = useRef(() => {
    bannerState.visible = true
  }).current

  const closeBannerModal = useRef(() => {
    bannerState.visible = false
    store.AppBannersStore.setVisible(false)
    trackCustomEventHansel(TRACK_EVENTS.HOME_BANNER_CLOSE, { userId: store.AuthStore.userId, username: store.AuthStore.userNickname })
  }).current

  const onBannerPress = useRef(() => {
    closeBannerModal()
    deeplinkNavigate(navigation, store.AppBannersStore.homeScreenBanner, true).then(() => {})
    trackCustomEventHansel(TRACK_EVENTS.HOME_BANNER_PRESS, { userId: store.AuthStore.userId, username: store.AuthStore.userNickname })
  }).current

  if (!homeScreenBanner) return null

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.Modal}
      isVisible={isVisible && imageLoaded}
      onModalShow={onModalShow}
    >
      <TouchableOpacity
        style={styles.Container}
        activeOpacity={0.95}
        onPress={onBannerPress}
      >
        { homeScreenBanner?.imageUri &&
            <CustomImage
              source={{ uri: homeScreenBanner.imageUri }}
              style={styles.BannerImage}
              resizeMode={'contain'}
              onLoadStart={onLoad}
            />
        }
      </TouchableOpacity>
      <TouchableOpacity onPress={closeBannerModal} style={styles.CrossIconStyle}>
        <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} style={styles.CrossIconStyle}/>
      </TouchableOpacity>
    </SwipeModal>
  )
})
