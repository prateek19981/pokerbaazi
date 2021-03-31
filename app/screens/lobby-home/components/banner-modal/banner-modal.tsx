import React, { FunctionComponent, useEffect, useRef } from 'react'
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
  const { homescreenBanner, showBanner } = store.AppBannersStore
  const bannerModalRef = useRef(null)

  const closeBannerModal = () => {
    store.AppBannersStore.setVisible(false)
  }

  useEffect(() => {
    if (homescreenBanner && homescreenBanner.imageUri) {
      FastImage.preload(
        [{ uri: homescreenBanner.imageUri }]
      )
    }
  }, [homescreenBanner.imageUri])

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-500}
      containerStyle={styles.Modal}
      isVisible={showBanner}
    >
      <View style={styles.Container}>
        <TouchableOpacity
          activeOpacity={0.95}
          onPress={() => {
            closeBannerModal()
            deeplinkNavigate(navigation, homescreenBanner, true).then(() => {})
          }}
        >
          <CustomImage
            source={{ uri: homescreenBanner.imageUri }}
            style={styles.BannerImage}
            resizeMode={'contain'}
          />
        </TouchableOpacity>
      </View>
    </SwipeModal>
  )
})
