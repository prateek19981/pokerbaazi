import React, { FunctionComponent, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { deeplinkNavigate } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { CustomImage } from '../custom-image'
import { SwipeModal } from '../swipe-modal'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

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
  }).current

  const onBannerPress = useRef(() => {
    closeBannerModal()
    deeplinkNavigate(navigation, store.AppBannersStore.homeScreenBanner, store)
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
      inOutAnimation={'spring'}
    >
      <CustomTouchableOpacity style={styles.Container} activeOpacity={0.95} onPress={onBannerPress}>
        { homeScreenBanner?.imageUri &&
            <CustomImage
              source={{ uri: homeScreenBanner.imageUri }}
              style={styles.BannerImage}
              resizeMode={'contain'}
              onLoadStart={onLoad}
            />
        }
      </CustomTouchableOpacity>
      <CustomTouchableOpacity onPress={closeBannerModal} style={styles.CrossIconStyle}>
        <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} style={styles.CrossIconStyle}/>
      </CustomTouchableOpacity>
    </SwipeModal>
  )
})
