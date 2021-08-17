import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { SwipeModal } from '@components'
import { styles } from './rewards-common-modal.styles'
import { StoreRewardModalUI, StoreRewardModalSuccessUI } from './components'
import moment from 'moment'
import { StoreRewardPowerUpModalUI } from './components/store-rewards-powerup-modal'

interface RewardsCommonModalProps {
  visible: boolean
  onShowModal?: (modalData, modalType?) => void
  onHideModal: () => void
  type?: string
  claimData?: any
  isLoading?: boolean
  onSubmit?: (val) => void
}

export const RewardsCommonModal: React.FunctionComponent<RewardsCommonModalProps> = (props) => {

  const { visible, type, claimData, onHideModal, isLoading, onSubmit } = props

  const navigation = useNavigation()

  const onModalClose = () => {
    onHideModal()
  }

  const handlePowerUp = () => {
    console.log(" reached here  ")
  }

  const placeOrderHandler = async (modalData, modalType) => {
    if (modalType.includes('physical')) {
      onHideModal()
      // @ts-ignore
      return navigation.navigate('StoreRewardAddressScreen', { modalData })
    }
    onSubmit(modalData.productId)
    onHideModal()
  }

  const getComponent = () => {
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
      tournamentDate={claimData && claimData.tournamentStartDate ? claimData.tournamentStartDate : moment()}
      note={'Do you want to continue ?'}
      buttons={[
        {
          actionText: 'No',
          action: () => onHideModal(),
          style: { button: styles.Button, text: styles.ButtonText },
        },
        {
          actionText: 'Yes',
          action: () => placeOrderHandler(claimData, type),
          style: { button: {}, text: {} },
        },
      ]}
      isLoading={isLoading}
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
}
