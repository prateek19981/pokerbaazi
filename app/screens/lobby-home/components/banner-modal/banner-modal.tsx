import React, { FunctionComponent, useRef, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { CustomImage, SwipeModal } from '@components'
import { deeplinkNavigate } from '@utils'
import { useStores } from '@models'
import { styles } from './banner-modal.styles'
import { colors, Icon } from '@theme'

export const BannerModal: FunctionComponent = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const { homescreenBanner, isVisible } = store.AppBannersStore
  const [imageLoaded, setImageLoaded] = useState(false)
  const bannerState = useRef({ visible: false }).current

  const onLoad = useRef(() => {
    setImageLoaded(true)
  }).current

  const onModalShow = useRef(() => {
    bannerState.visible = true
  }).current

  const closeBannerModal = useRef(() => {
    if (bannerState.visible) {
      bannerState.visible = false
      store.AppBannersStore.setVisible(false)
    }
  }).current

  const onBannerPress = useRef(() => {
    closeBannerModal()
    deeplinkNavigate(navigation, store.AppBannersStore.homescreenBanner, true).then(() => {})
  }).current

  if (!homescreenBanner) return null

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
        { homescreenBanner?.imageUri &&
            <CustomImage
              source={{ uri: homescreenBanner.imageUri }}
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
