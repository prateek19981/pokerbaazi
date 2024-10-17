import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomImage, CustomFastText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { styles } from './poker-shuffled-ingress-modal.styles'
import { translate } from '@translate'
import { getImage } from '@assets'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const PokerShuffledIngressModal = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { ingressModalVisible, toggleIngressModalVisible } = store.PokerShuffledStore

  const hideModal = (): void => {
    toggleIngressModalVisible(false)
  }

  const showPokerShuffled = (): void => {
    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_BOTTOMSHEET_CLICKED, store.AuthStore, {source: 'shuffled'})
    hideModal()
    navigation.navigate('PokerShuffled')
  }

  return (
    <SwipeModal
      enableSwipe={true}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={ingressModalVisible}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={350}
    >
      <CustomView style={styles.ModalContentContainer}>
        <CustomImage source={getImage('image_shuffled_ingress')} style={styles.Image}/>
        <CustomTouchableOpacity onPress={showPokerShuffled} style={styles.ButtonContainer}>
          <CustomFastText style={styles.ButtonText}>{translate('shuffled.startExploring')}</CustomFastText>
        </CustomTouchableOpacity>
      </CustomView>
    </SwipeModal>
  )
})
