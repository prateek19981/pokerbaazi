import React, { useEffect, useRef } from 'react'
import { BackHandler } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

import { styles } from './home-navigation-modal.styles'
import { ModalAnimation, ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { AllGames } from './components'

export interface ModalProps {}

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(() => {
  const store = useStores()

  const { showAllGamesModal } = store.AppStateStore
  const { sections = [] } = store.AppStaticConfigStore.gameAllConfig || {}

  const modalRef = useRef(null)

  const hide = useRef(() => modalRef.current?.hide()).current

  const onModalHide = useRef(() => {
    store.AppStateStore.setShowAllGamesModal(false)
  }).current

  const onBackPress = useRef(() => {
    hide()
    return true
  }).current

  const subscriptionRef = useRef(null)

  useEffect(() => {
    if (showAllGamesModal) {
      subscriptionRef.current = BackHandler.addEventListener('hardwareBackPress', onBackPress)
    } else {
      subscriptionRef.current?.remove?.()
    }
  }, [showAllGamesModal])

  if (!showAllGamesModal) {
    return null
  }

  return (
    <SwipeModal
      tag={'HomeNavigationModal'}
      isVisible={true}
      ref={modalRef}
      onModalHide={onModalHide}
      onBackdropPress={hide}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.Modal}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
      animationOffset={-200}
      showHeader={false}
      enableSwipe={true}
    >
      <AllGames allGamesSections={sections} hideModal={hide} />
    </SwipeModal>
  )
})
