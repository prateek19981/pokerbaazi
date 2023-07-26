import React, { FunctionComponent, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { Device } from '@baazi-games/rn-utils-device'

import { deeplinkNavigate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomImage, CustomTouchableOpacity } from '../custom-native-components'
import { ModalAnimation, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { Icon } from '../icon'

import { CROSS_ICON_MINI_SIZE, CROSS_ICON_SIZE, styles } from './banner-modal.styles'

export const BannerModal: FunctionComponent = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const { homeScreenBanner, isVisible, isMinimised } = store.AppBannersStore
  const playStoreHideDetails = store.AppStaticConfigStore.playStoreHideDetails
  const [imageLoaded, setImageLoaded] = useState(false)

  const onLoad = useRef(() => {
    setImageLoaded(true)
  }).current

  const closeBannerModal = useRef(() => {
    if (store.AppBannersStore.isMinimised) {
      store.AppBannersStore.setVisible(false)
    } else {
      store.AppBannersStore.toggleMinimise()

    }
  }).current

  const onBannerPress = () => {

    // common banner clicked event
    trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
      banner_name: homeScreenBanner.name,
      lobby_name: 'BannerModal',
      redirection: store.AppBannersStore.homeScreenBanner,
      banner_type: 'POP_UP',
    })

    trackEventCleverTap(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      bannerType: 'POP_UP',
      bannerName: homeScreenBanner.name,
      isMinimised
    })
    if (isMinimised) {
      store.AppBannersStore.toggleMinimise()
    } else {
      closeBannerModal()
      !playStoreHideDetails && deeplinkNavigate(navigation, store.AppBannersStore.homeScreenBanner, store)
    }
  }

  if (!homeScreenBanner || !isVisible) return null

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.ParentContainer}
      isVisible={imageLoaded}
      inOutAnimation={ModalAnimation.SLIDE}
      slideDirection={'right'}
      tag={'BannerModal'}
      modalStyle={!isMinimised ? styles.Modal : styles.ModalMini}
    >
      <CustomTouchableOpacity activeOpacity={0.9} style={!isMinimised ? styles.Container : styles.ContainerMini} onPress={onBannerPress}>
        {homeScreenBanner?.imageUri && (
          <CustomImage
            source={{ uri: homeScreenBanner.imageUri }}
            style={styles.BannerImage}
            resizeMode={'contain'}
            onLoadEnd={onLoad}
            onLoadStart={Device.isAndroid ? onLoad : undefined}
            placeholder={null}
          />
        )}
      </CustomTouchableOpacity>
      <CustomTouchableOpacity
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        onPress={closeBannerModal}
        style={!isMinimised ? styles.CrossIconStyle : styles.CrossIconStyleMini}
      >
        <Icon
          name={'header-cross-filled-sharp'}
          size={!isMinimised ? CROSS_ICON_SIZE : CROSS_ICON_MINI_SIZE}
          color={colors.palette.white}
          style={!isMinimised ? styles.CrossIconStyle : styles.CrossIconStyleMini}
        />
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})
