import React, { FunctionComponent, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { Device } from '@baazi-games/rn-utils-device'

import { deeplinkNavigate } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { CustomImage, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '../swipe-modal'
import { Icon } from '../icon'

import { ModalAnimation } from '../swipe-modal/swipe-modal.props'
import { CROSS_ICON_MINI_SIZE, CROSS_ICON_SIZE, styles } from './banner-modal.styles'

export const BannerModal: FunctionComponent = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const { homeScreenBanner, isVisible, isMinimised } = store.AppBannersStore
  const playStoreHideDetails = store.AppStaticConfigStore.playStoreHideDetails
  const [imageLoaded, setImageLoaded] = useState(false)
  const bannerState = useRef({ visible: false }).current

  const onLoad = useRef(() => {
    setImageLoaded(true)
  }).current

  const onLoadReverse = useRef(() => {
  }).current

  const onModalShow = useRef(() => {
    bannerState.visible = true
  }).current

  const closeBannerModal = useRef(() => {
    bannerState.visible = false
    store.AppBannersStore.setVisible(false)
  }).current

  const onBannerPress = () => {
    if (isMinimised) {
      store.AppBannersStore.toggleMinimise()
    } else {
      closeBannerModal()
      !playStoreHideDetails && deeplinkNavigate(navigation, store.AppBannersStore.homeScreenBanner, store)
    }
  }

  if (!homeScreenBanner && !isVisible) return null

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.ParentContainer}
      isVisible={imageLoaded}
      onModalShow={onModalShow}
      inOutAnimation={ModalAnimation.SLIDE}
      slideDirection={'right'}
      tag={"BannerModal"}
      modalStyle={!isMinimised ? styles.Modal : styles.ModalMini}
    >
      <CustomTouchableOpacity activeOpacity={0.9} style={!isMinimised ? styles.Container : styles.ContainerMini} onPress={onBannerPress}>
        { homeScreenBanner?.imageUri &&
            <CustomImage
              source={{ uri: homeScreenBanner.imageUri }}
              style={styles.BannerImage}
              resizeMode={'contain'}
              onLoadEnd={onLoad}
              onLoadStart={Device.isAndroid ? onLoad : onLoadReverse}
              placeholder={null}
            />
        }
      </CustomTouchableOpacity>
      <CustomTouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} onPress={closeBannerModal} style={!isMinimised ? styles.CrossIconStyle : styles.CrossIconStyleMini}>
        <Icon name={'header-cross-filled-sharp'} size={!isMinimised ? CROSS_ICON_SIZE : CROSS_ICON_MINI_SIZE} color={colors.palette.white} style={!isMinimised ? styles.CrossIconStyle : styles.CrossIconStyleMini}/>
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})
