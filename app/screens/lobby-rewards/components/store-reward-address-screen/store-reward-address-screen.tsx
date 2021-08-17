import React, { useEffect, useState } from 'react'
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { Button, CardView, CustomImage, ScreenHeader, LoadProgress } from '@components'
import { colors, Icon } from '@theme'
import { images, ScrollView, isEmpty } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import { RewardsCommonModal } from '../rewards-common-modal/rewards-common-modal'
import { styles } from './store-reward-address-screen.styles'

export interface StoreRewardAddressScreenProps {
  route: {
    params: any
  }
}

const screenId = 'StoreRewardAddress'

export const StoreRewardAddressScreen: React.FunctionComponent<StoreRewardAddressScreenProps> = observer((props) => {

  const rootStore = useStores()
  const { successModalMessage, postRewardClaimDetails, isLoading, isDialogOpen, toggleDialog, fetchRewardsAddressList, defaultOrAnyAvailableAddress, resetAddress, fetchRewardsStoreAddressModalStates } = rootStore.MyRewardStore
  const [isScreenLoading, setIsScreenLoading] = useState(true)
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')
  const { modalData } = props.route?.params

  const navigation = useNavigation()

  useEffect(() => {
    (async () => {
      setIsScreenLoading(true)
      await fetchRewardsAddressList(screenId)
      await fetchRewardsStoreAddressModalStates(screenId)
      setIsScreenLoading(false)
    })()

    return () => {
      resetAddress()
    }
  }, [])

  const hideModal = () => {
    toggleDialog(screenId, false)
    navigation.goBack()
  }

  const showModal = (modalData, modalType) => {
    setData(modalData)
    setModalType(modalType)
  }

  const closeModal = () => {
    return null
  }

  const onSubmit = async () => {
    const payload = {
      'reward_id': modalData.productId,
      'address_id': defaultOrAnyAvailableAddress.addressId
    }
    await postRewardClaimDetails(screenId, payload)
  }

  useEffect(() => {
    if (successModalMessage[screenId]) {
      showModal(successModalMessage[screenId], 'successModal')
    }
  }, [successModalMessage[screenId]])

  const getCombinedAddress = (addressObj) => {
    const addressFields = [
      'addressLine1', 'addressLine2', 'city', 'state', 'pinCode'
    ]
    let combinedAddress = ''
    for (const obj of addressFields) {
      if (addressObj[obj]) {
        combinedAddress = combinedAddress.concat(addressObj[obj], obj !== 'pinCode' ? ', ' : '')
      }
    }
    return combinedAddress
  }

  return (
    <>
      <View style={styles.Container}>
        <ScreenHeader
          title={'Address'}
        />
        {isScreenLoading ? <LoadProgress visible={true}/> : <><ScrollView>
          <CardView style={styles.AddressContainer}>
            {(!isEmpty(defaultOrAnyAvailableAddress)) ? <><View style={styles.FullNameTagContainer}>
              <View style={styles.FullNameContainer}>
                <Text style={styles.FullNameText}>{defaultOrAnyAvailableAddress.fullName} </Text>
                {defaultOrAnyAvailableAddress.isDefault ? <Text style={styles.DefaultText}>( Default )</Text> : null}
              </View>
              <View style={styles.AddressTagContainer}>
                {defaultOrAnyAvailableAddress.addressLabel
                  ? <Text style={styles.AddressTag}>{defaultOrAnyAvailableAddress.addressLabel.toUpperCase()}</Text> : null}
              </View>
            </View>
            <Text style={styles.Address}>{getCombinedAddress(defaultOrAnyAvailableAddress)}</Text>
            <View style={styles.MobileContainer}>
              <Text style={styles.MobileText}>Mobile: </Text>
              <Text style={styles.MobileNo}>{defaultOrAnyAvailableAddress.mobile}</Text>
            </View></> : null}
            <Button
              title={isEmpty(defaultOrAnyAvailableAddress) ? 'ADD NEW ADDRESS' : 'CHANGE OR ADD NEW ADDRESS'}
              type='solid'
              containerStyle={styles.ChangeAddressButtonContainer}
              buttonStyle={styles.ChangeAddressButton}
              titleStyle={styles.ChangeAddressButtonText}
              onPress={() => {
                if (isEmpty(defaultOrAnyAvailableAddress)) {
                  // @ts-ignore
                  navigation.navigate('StoreRewardAddressDetailScreen', { modalData })
                } else {
                  // @ts-ignore
                  navigation.navigate('StoreRewardSelectAddressScreen', { modalData })
                }
              }}
            />
          </CardView>
          <View style={styles.EstimatedDeliveryTextContainer}>
            <Text style={styles.EstimatedDeliveryText}>ESTIMATED DELIVERY : </Text>
            <Text style={styles.EstimatedDeliverySubText}>The item will be delivered in 7 - 10 days.</Text>
          </View>
          <CardView style={styles.ProductContainer}>
            <ImageBackground resizeMode={'stretch'}
              source={{ uri: modalData.backgroundImage3x }}
              style={styles.BackgroundImage}>
              <View style={styles.CrossIconContainer}>
                <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={closeModal}>
                  <Icon name={'header-cross'} size={30} color={colors.palette.transparent} />
                </TouchableOpacity>
              </View>
              <View style={styles.RewardsDetailsContainer}>
                <View style={styles.ProductImageContainer}>
                  <CustomImage resizeMode={'contain'} source={{ uri: modalData.image3x }} style={styles.ProductImage} />
                </View>
                <Text style={[styles.ProductText1, { color: modalData.titleTextColor }]}>{modalData.title}</Text>
                <Text style={[styles.ProductText2, { color: modalData.subTitleTextColor }]}>{modalData.subTitle}</Text>
              </View>
              <View style={styles.RewardsPointsContainer}>
                <View style={[styles.RewardsPointsButton, { backgroundColor: modalData.diamondBtnBgColor }]}>
                  <CustomImage source={images['image_diamond_reward_icon']} style={styles.RewardDiamondIcon} />
                  <Text style={[styles.ProductPointsText, { color: modalData.diamondBtnTextColor }]}>{modalData.diamondsRequired}</Text>
                </View>
              </View>
            </ImageBackground>
          </CardView>
        </ScrollView>
        <Button
          title={isEmpty(defaultOrAnyAvailableAddress) ? 'CONTINUE' : 'SUBMIT ORDER'}
          type="solid"
          containerStyle={styles.ContinueButtonContainer}
          buttonStyle={styles.ContinueButton}
          titleStyle={styles.ContinueButtonText}
          onPress={onSubmit}
          loading={isLoading}
          disabled={isEmpty(defaultOrAnyAvailableAddress)}
        /></>}
      </View>
      <RewardsCommonModal
        visible={isDialogOpen[screenId]}
        onShowModal={showModal}
        onHideModal={hideModal}
        type={modalType}
        claimData={data}
      />
    </>
  )
})
