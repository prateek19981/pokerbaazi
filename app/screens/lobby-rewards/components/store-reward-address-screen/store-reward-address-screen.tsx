import React, { useEffect, useState } from 'react'
import { View, ImageBackground } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import {
  Button,
  CardView,
  CustomImage,
  ScreenHeader,
  LoadProgress,
  CustomTouchableOpacity,
  CustomText,
} from '@components'
import { colors, Icon } from '@theme'
import { images, ScrollView, isEmpty } from '@utils'
import { useStores } from '@models'

import { RewardsCommonModal } from '../rewards-common-modal/rewards-common-modal'
import { styles } from './store-reward-address-screen.styles'

export interface StoreRewardAddressScreenProps {
  route: {
    params: any
  }
}

const screenId = 'StoreRewardAddress'

export const StoreRewardAddressScreen: React.FunctionComponent<StoreRewardAddressScreenProps> = observer((props) => {

  const navigation = useNavigation()
  const store = useStores()

  const { successModalMessage, isLoading, isDialogOpen, defaultOrAnyAvailableAddress } = store.MyRewardStore
  const [isScreenLoading, setIsScreenLoading] = useState(true)
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')
  const { modalData } = props.route?.params || {}

  useEffect(() => {
    (async () => {
      setIsScreenLoading(true)
      await store.MyRewardStore.fetchRewardsAddressList()
      await store.MyRewardStore.fetchRewardsStoreAddressModalStates()
      setIsScreenLoading(false)
    })()

    return () => {
      store.MyRewardStore.resetAddress()
    }
  }, [])

  const hideModal = () => {
    store.MyRewardStore.toggleDialog(screenId, false)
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
    await store.MyRewardStore.postRewardClaimDetails(payload)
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
                <CustomText style={styles.FullNameText}>{defaultOrAnyAvailableAddress.fullName} </CustomText>
                {defaultOrAnyAvailableAddress.isDefault ? <CustomText style={styles.DefaultText}>( Default )</CustomText> : null}
              </View>
              <View style={styles.AddressTagContainer}>
                {defaultOrAnyAvailableAddress.addressLabel
                  ? <CustomText style={styles.AddressTag}>{defaultOrAnyAvailableAddress.addressLabel.toUpperCase()}</CustomText> : null}
              </View>
            </View>
            <CustomText style={styles.Address}>{getCombinedAddress(defaultOrAnyAvailableAddress)}</CustomText>
            <View style={styles.MobileContainer}>
              <CustomText style={styles.MobileText}>Mobile: </CustomText>
              <CustomText style={styles.MobileNo}>{defaultOrAnyAvailableAddress.mobile}</CustomText>
            </View></> : null}
            <Button
              title={isEmpty(defaultOrAnyAvailableAddress) ? 'ADD NEW ADDRESS' : 'CHANGE OR ADD NEW ADDRESS'}
              type='solid'
              containerStyle={styles.ChangeAddressButtonContainer}
              buttonStyle={styles.ChangeAddressButton}
              titleStyle={styles.ChangeAddressButtonText}
              onPress={() => {
                if (isEmpty(defaultOrAnyAvailableAddress)) {
                  navigation.navigate('StoreRewardAddressDetailScreen', { modalData })
                } else {
                  navigation.navigate('StoreRewardSelectAddressScreen', { modalData })
                }
              }}
            />
          </CardView>
          <View style={styles.EstimatedDeliveryTextContainer}>
            <CustomText style={styles.EstimatedDeliveryText}>ESTIMATED DELIVERY : </CustomText>
            <CustomText style={styles.EstimatedDeliverySubText}>The item will be delivered in 7 - 10 days.</CustomText>
          </View>
          <CardView style={styles.ProductContainer}>
            <ImageBackground resizeMode={'stretch'}
              source={{ uri: modalData.backgroundImage3x }}
              style={styles.BackgroundImage}>
              <View style={styles.CrossIconContainer}>
                <CustomTouchableOpacity onPress={closeModal}>
                  <Icon name={'header-cross'} size={30} color={colors.palette.transparent} />
                </CustomTouchableOpacity>
              </View>
              <View style={styles.RewardsDetailsContainer}>
                <View style={styles.ProductImageContainer}>
                  <CustomImage resizeMode={'contain'} source={{ uri: modalData.image3x }} style={styles.ProductImage} />
                </View>
                <CustomText style={[styles.ProductText1, { color: modalData.titleTextColor }]}>{modalData.title}</CustomText>
                <CustomText style={[styles.ProductText2, { color: modalData.subTitleTextColor }]}>{modalData.subTitle}</CustomText>
              </View>
              <View style={styles.RewardsPointsContainer}>
                <View style={[styles.RewardsPointsButton, { backgroundColor: modalData.diamondBtnBgColor }]}>
                  <CustomImage source={images['image_diamond_reward_icon']} style={styles.RewardDiamondIcon} />
                  <CustomText style={[styles.ProductPointsText, { color: modalData.diamondBtnTextColor }]}>{modalData.diamondsRequired}</CustomText>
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
