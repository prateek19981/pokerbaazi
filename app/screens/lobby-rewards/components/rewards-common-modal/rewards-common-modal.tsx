import React, { useEffect } from 'react'
import { View } from 'react-native'
import { SwipeModal } from '@components'
import { styles } from './rewards-common-modal.styles'
import { StoreRewardModalUI, StoreRewardModalSuccessUI, StoreRewardModalAddressUI } from './components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'

interface RewardsCommonModalProps {
  visible: boolean
  onShowModal: (modalData, modalType?) => void
  onHideModal: () => void
  onModalChange: (modalData, modalType) => void
  type?: string
  claimData?: any
}

const ScreenID = 'MyRewardsModal'

export const RewardsCommonModal: React.FunctionComponent<RewardsCommonModalProps> = observer((props) => {

  const { visible, type, claimData, onHideModal, onModalChange } = props

  const rootStore = useStores()
  const navigation = useNavigation()

  const { successModalMessage, postRewardClaimDetails, openSuccessModal } = rootStore.MyRewardStore

  const onModalClose = () => {
    onHideModal()
  }

  useEffect(() => {
    if (successModalMessage) {
      onModalChange(successModalMessage, 'successModal')
    }

    return () => {
      openSuccessModal('')
    }
  }, [successModalMessage])

  const placeOrderHandler = async (modalData, modalType, userAddress?) => {
    if (modalType.includes('physical')) {
      onHideModal()
      navigation.navigate('StoreRewardAddressScreen', { modalData })
      return
    }
    const payload = {
      'reward_id': modalData.productId,
      ...userAddress
    }
    // if (modalType.includes('physical')) {
    //   return onModalChange(modalData, 'addressModal')
    // }
    await postRewardClaimDetails(ScreenID, payload)
  }

  const getComponent = () => {
    // if (type === 'addressModal') {
    //   return <StoreRewardModalAddressUI
    //     crossIconHandler={onHideModal}
    //     modalData={claimData}
    //     buttons={[
    //       {
    //         actionText: 'CANCEL',
    //         action: () => onHideModal(),
    //         style: { button: styles.Button, text: styles.ButtonText },
    //       },
    //       {
    //         actionText: 'PLACE ORDER',
    //         action: (payload) => placeOrderHandler(claimData, type, payload),
    //         style: { button: {}, text: {} },
    //       },
    //     ]}
    //   />
    // } else {
    if (type === 'successModal') {
      return <StoreRewardModalSuccessUI
        crossIconHandler={onHideModal}
        successMessage={claimData}
      />
    }
    return <StoreRewardModalUI
      crossIconHandler={onHideModal}
      header={'REWARD'}
      subHeader={claimData?.title}
      costHeading={'Cost'}
      rewardPoints={claimData?.diamondsRequired}
      tournamentName={claimData?.tournamentName}
      tournamentDate={claimData?.tournamentStartDate}
      note={'Do you want to continue ?'}
      buttons={[
        {
          actionText: 'CANCEL',
          action: () => onHideModal(),
          style: { button: styles.Button, text: styles.ButtonText },
        },
        {
          actionText: 'PLACE ORDER',
          action: () => placeOrderHandler(claimData, type),
          style: { button: {}, text: {} },
        },
      ]}
    />
  }

  return (
    <SwipeModal
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      animationDuration={150}
      onBackdropPress={onModalClose}
      onModalClosing={onModalClose}
    >
      <View style={styles.Container}>
        {getComponent()}
      </View>
    </SwipeModal>
  )
})
