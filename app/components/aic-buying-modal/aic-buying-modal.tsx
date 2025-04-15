import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'

import { makeStyles } from './aic-buying-modal.styles'
import { AicBuyingCard } from './components/aic-buying-card/aic-buying-card'
import { AicDepositBottomSheet } from './components/aic-deposit-bottom-sheet/aic-deposit-bottom-sheet'
import { CustomView, SwipeModal } from '@components'
import { useStores } from '@models'
import { AicUserNameInput } from './components/aic-user-name-input/aic-user-name-input'

export const AicBuyingModal: React.FunctionComponent = observer(() => {
  const styles = makeStyles(colors)
  const store = useStores()
  const { aicBuyingModalVisible, setAicBuyingModalVisible, aicPackageList } = store.AICStore
  const { selectedAicPackage, setSelectedAicPackage } = store.PaymentStore
  const { personalInformation } = store.UserStore

  const userFirstNameAvailable = personalInformation.firstName && personalInformation.firstName !== 'none'

  const [isModalVisible, setIsModalVisible] = useState(false)
  const [showBuyInModal, setShowBuyInModal] = useState(false)

  const onModalHide = useRef((): void => setAicBuyingModalVisible(false)).current

  useEffect(() => {
    if (aicBuyingModalVisible) {
      setIsModalVisible(true)
      setShowBuyInModal(true)
    } else {
      setTimeout(() => {
        setIsModalVisible(false)
      }, 250)
    }
  }, [aicBuyingModalVisible])

  if (!isModalVisible) return null

  return (
    <SwipeModal
      tag={'AicBuyingModal'}
      isVisible={aicBuyingModalVisible && showBuyInModal}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      // onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={false}
      avoidKeyboard={true}
    >

      <CustomView style={styles.ModalBackground}>
        {userFirstNameAvailable
          ? (
            <>
              <AicBuyingCard
                selectedAicPackage={selectedAicPackage}
                setSelectedAicPackage={setSelectedAicPackage}
                aicPackageList={aicPackageList}
              />
              <AicDepositBottomSheet
                selectedAicPackage={selectedAicPackage}
                onModalHide={onModalHide}
                setShowBuyInModal={(value) => setShowBuyInModal(value)}
              />
            </>
          )
          : (
            <AicUserNameInput />
          )}
      </CustomView>
    </SwipeModal>
  )
})
