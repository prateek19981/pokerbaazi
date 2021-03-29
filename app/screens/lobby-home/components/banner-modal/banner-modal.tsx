import React, { FunctionComponent, useRef } from 'react'
import { CustomImage, SwipeModal } from '@components'
import { styles } from './banner-modal.styles'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { deeplinkNavigate } from '@utils'
import FastImage from 'react-native-fast-image'

// FIXME - add interface
interface BannerModalProps {
  homescreenBanner: any
}

export const BannerModal: FunctionComponent<BannerModalProps> = props => {
  const navigation = useNavigation()
  const { homescreenBanner } = props
  const bannerModalRef = useRef(null)

  const closeBannerModal = () => {
    bannerModalRef.current.hide()
  }

  if (homescreenBanner && homescreenBanner.imageUri) {
    FastImage.preload(
      [{ uri: homescreenBanner.imageUri }]
    )
  }

  return (
    <SwipeModal
      ref={bannerModalRef}
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-500}
      containerStyle={styles.Modal}
      isVisible={homescreenBanner.showBanner}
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
}
