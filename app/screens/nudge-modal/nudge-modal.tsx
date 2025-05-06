import React, { useEffect, useRef } from 'react'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { BackHandler, View } from 'react-native'

import { ModalAnimation, ModalType, SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import {
  TinyCarouselReanimated
} from '@components'
import { Device } from '@utils'

import { makeStyles } from './nudge-modal.styles'
import { SwipeDetailModal } from './transaction-modal'

export const NudgeModal: React.FunctionComponent = observer(() => {
  const store = useStores()
  const {
    showPendingTransactionModal,
    homeScreenFocused,
    nudgeModalData,
    completedTxnNudgeModalData,
    setNudgeModalData
  } = store.AppStateStore

  const transactions = completedTxnNudgeModalData?.length > 0 ? completedTxnNudgeModalData : nudgeModalData

  const { colors, isDark } = useTheme()
  const modalData = [...transactions]
  const styles = makeStyles(colors, isDark)

  const showNudgeModal = !showPendingTransactionModal && homeScreenFocused && modalData?.length > 0
  const modalRef = useRef<SwipeModalRef>(null)
  const hide = useRef(() => modalRef.current?.hide()).current

  const onModalHide = (): void => {
    modalRef.current?.hide && modalRef.current.hide()
    setTimeout(() => {
      if (completedTxnNudgeModalData?.length > 0) {
        const txnidArray = completedTxnNudgeModalData.map((item) => item.txnid)
        store.CashierStore.removeTransactionIds(txnidArray)
        store.CashierStore.removeTransactionData(txnidArray)
        store.AppStateStore.setCompletedTxnNudgeModalData([])
      }
      setNudgeModalData([])
    }, 300)
  }

  const onBackPress = useRef(() => {
    hide()
    return true
  }).current

  const subscriptionRef = useRef(null)
  useEffect(() => {
    if (showNudgeModal) {
      subscriptionRef.current = BackHandler.addEventListener('hardwareBackPress', onBackPress)
    } else {
      subscriptionRef.current?.remove?.()
    }
  }, [showNudgeModal])

  return (
    <SwipeModal
      tag={'HomeNavigationModal'}
      isVisible={showNudgeModal}
      ref={modalRef}
      onModalHide={onModalHide}
      onBackdropPress={hide}
      modalStyle={styles.ModalStyle}
      containerStyle={styles.Modal}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
      animationOffset={-200}
      showHeader={false}
      enableSwipe={false}
    >
      {modalData?.length > 1
        ? (
          <TinyCarouselReanimated
            items={modalData}
            renderItem={({ item }) =>
              item ? <SwipeDetailModal hide={hide} item={item} /> : null
            }
            autoplay={false}
            showPaginationDots={true}
            paginationStyle={styles.PaginationDots}
            height={Device.screenHeight}
            loop={false}
          />
        )
        : (
          <View style={{ height: Device.screenHeight }}>
            {transactions?.[0] ? <SwipeDetailModal hide={hide} item={transactions?.[0]} /> : null}
          </View>
        )}
    </SwipeModal>
  )
})
