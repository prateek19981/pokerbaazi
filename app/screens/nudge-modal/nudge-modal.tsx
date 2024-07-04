import React, { useEffect, useRef } from 'react'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { BackHandler, View } from 'react-native'

import { ModalAnimation, ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import {
  TinyCarouselReanimated
} from '@components'
import {
  NUDGE_TYPES
} from '@constants'
import { useNavigation } from '@react-navigation/core'
import { Device } from '@utils'

import { OfcAutoClaimModal } from '../ofc-rewards/components/bottom-sheets/ofc-auto-claim-modal'
import { makeStyles } from './nudge-modal.styles'
import { SwipeDetailModal } from './transaction-modal'

export const NudgeModal: React.FunctionComponent = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const {
    showPendingTransactionModal,
    homeScreenFocused,
    nudgeModalData,
    completedTxnNudgeModalData,
    setNudgeModalData
  } = store.AppStateStore

  const { autoClaimOfc, updateAutoClaimOfcData } = store.OfcRewardsStore

  const transactions = completedTxnNudgeModalData?.length > 0 ? completedTxnNudgeModalData : nudgeModalData
  const autoClaimOfcValue = autoClaimOfc

  const { colors, isDark } = useTheme()
  const modalData = [...autoClaimOfcValue, ...transactions]
  const styles = makeStyles(colors, isDark)

  const showNudgeModal = !showPendingTransactionModal && homeScreenFocused && modalData?.length > 0
  const modalRef = useRef(null)
  const hide = useRef(() => modalRef.current?.hide()).current

  const onModalHide = () => {
    modalRef.current?.hide()
    setTimeout(() => {
      if (completedTxnNudgeModalData?.length > 0) {
        const txnidArray = completedTxnNudgeModalData.map((item) => item.txnid)

        store.CashierStore.removeTransactionIds(txnidArray)
        store.CashierStore.removeTransactionData(txnidArray)
        store.AppStateStore.setCompletedTxnNudgeModalData([])
      }
      updateAutoClaimOfcData([])
      setNudgeModalData([])
    }, 300)
  }

  const onBackPress = useRef(() => {
    hide()
    return true
  }).current

  useEffect(() => {
    if (showNudgeModal) {
      BackHandler.addEventListener('hardwareBackPress', onBackPress)
    } else {
      BackHandler.removeEventListener('hardwareBackPress', onBackPress)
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
      {modalData?.length > 1 ? (
        <TinyCarouselReanimated
          items={modalData}
          renderItem={({ item }) => {
            if (item?.type === NUDGE_TYPES.AUTO_CLAIMED) {
              return (
                <View style={styles.OfcContainer}>
                  <OfcAutoClaimModal item={item} onModalHide={hide} continueAction={() => { navigation.navigate('OfcAllCashRewards') }} />
                </View>
              )
            } else {
              return item ? <SwipeDetailModal hide={hide} item={item} /> : null
            }
          }}
          autoplay={false}
          showPaginationDots={true}
          paginationStyle={styles.PaginationDots}
          height={Device.screenHeight}
          loop={false}
        />
      ) : autoClaimOfcValue.length > 0 ? (
        <View style={{ height: Device.screenHeight }}>
          <OfcAutoClaimModal onModalHide={() => { hide() }} item={autoClaimOfcValue[0]} continueAction={() => { navigation.navigate('OfcAllCashRewards') }} />
        </View>
      ) : (
        <View style={{ height: Device.screenHeight }}>
           {transactions?.[0] ? <SwipeDetailModal hide={() => { hide() }} item={transactions?.[0]} /> : null}
        </View>
      )}
    </SwipeModal>
  )
})
