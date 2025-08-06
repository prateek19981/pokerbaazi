import React, { useEffect } from 'react'
import { CustomText, CustomView, SwipeModal } from '@components'
import { Portal } from '@gorhom/portal'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from './info-modal.styles'
import { ModalType1Data, ModalType2Data } from '../leaderboard'
import { BackHandler } from 'react-native'

interface ModalType1Props {
  modalType1: ModalType1Data
}

interface ModalType2Props {
  modalType2: ModalType2Data
}

export const ModalType1: React.FC<ModalType1Props> = ({ modalType1 }) => (
  <CustomView style={styles.Modal1Container}>
    <CustomText style={styles.PointsText}>{modalType1.title}</CustomText>
    <CustomView style={styles.InfoContainer}>
      <CustomText numberOfLines={2} style={styles.InfoText1}>{modalType1.description1}</CustomText>
      <CustomText style={styles.InfoText2}>{modalType1.formula}</CustomText>
      <CustomText style={styles.InfoText3}>{modalType1.description2}</CustomText>
    </CustomView>
  </CustomView>
)

export const ModalType2: React.FC<ModalType2Props> = ({ modalType2 }) => (
  <CustomView style={styles.Modal1Container}>
    <CustomText style={styles.PointsText}>{modalType2.title}</CustomText>
    <CustomView style={styles.InfoContainer}>
      <CustomText style={[styles.InfoText2, styles.MgTop0]}>{modalType2.description}</CustomText>
    </CustomView>
  </CustomView>
)

export const InfoModal: React.FC = observer(() => {
  const store = useStores()
  const { isListInfoModal1Open, isListInfoModal2Open, updateIsListInfoModal1Open, updateIsListInfoModal2Open } = store.TcocLeaderboardStore

  const { modalType1Data, modalType2Data } = store.TcocLeaderboardStore
  // Determine if either modal is open
  const isVisible = isListInfoModal1Open || isListInfoModal2Open

  const hideModal = (): void => {
    if (isListInfoModal1Open) updateIsListInfoModal1Open(false)
    if (isListInfoModal2Open) updateIsListInfoModal2Open(false)
  }

  useEffect(() => {
    const onBackPress = () => {
      if (isVisible) {
        hideModal()
        return true
      }
      return false
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress)

    return () => backHandler.remove()
  }, [isVisible])

  return (
    <Portal>
      <SwipeModal
        enableSwipe={true}
        onBackdropPress={hideModal}
        onModalHide={hideModal}
        isVisible={isVisible}
        showHeader={false}
        containerStyle={styles.BottomSheetCont}
        animationOffset={-350}
      >
        {isListInfoModal1Open && (
          <ModalType1 modalType1={modalType1Data}/>
        )}
        {isListInfoModal2Open && (
          <ModalType2 modalType2={modalType2Data}/>
        )}
      </SwipeModal>
    </Portal>
  )
})
