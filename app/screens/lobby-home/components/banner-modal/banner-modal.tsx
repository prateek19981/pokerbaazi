import React, { FunctionComponent, useState } from 'react'
import { CustomImage, SwipeModal } from '@components'
import { styles } from './banner-modal.styles'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { deeplinkNavigate } from '@utils'
import FastImage from 'react-native-fast-image'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

export const BannerModal: FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { homescreenBanner, isVisible } = store.AppBannersStore
  const [imageLoaded, setImageLoaded] = useState(false)
  const closeBannerModal = () => {
    store.AppBannersStore.setVisible(false)
  }

  const onLoad = () => setImageLoaded(true)

  if (!homescreenBanner) return null

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-150}
      containerStyle={styles.Modal}
      isVisible={isVisible && imageLoaded}
    >
      <TouchableOpacity
        style={styles.Container}
        activeOpacity={0.95}
        onPress={() => {
          closeBannerModal()
          deeplinkNavigate(navigation, homescreenBanner, true).then(() => {})
        }}
      >
        {
            homescreenBanner?.imageUri &&
            <CustomImage
              source={{ uri: homescreenBanner.imageUri }}
              style={styles.BannerImage}
              resizeMode={'contain'}
              onLoad={onLoad}
            />
        }
      </TouchableOpacity>
    </SwipeModal>
  )
})
