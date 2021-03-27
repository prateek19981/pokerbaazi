import React, { FunctionComponent, useRef } from 'react'
import { CustomImage, SwipeModal } from '@components'
import { styles } from './banner-modal.styles'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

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
        <CustomImage
          source={{ uri: homescreenBanner.imageUri }}
          style={{ height: 100 }}
          resizeMode={'contain'}
        />
        {homescreenBanner.buttonText && (
          <TouchableOpacity
            onPress={() => {
              closeBannerModal()
              navigation.navigate('BrowserView', {
                uri: homescreenBanner.redirectionParams.redirectionUrl,
                title: homescreenBanner.name,
              })
            }
            }
            style={styles.Button}
          >
            <Text style={styles.ButtonText}>{homescreenBanner.buttonText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </SwipeModal>
  )
}
