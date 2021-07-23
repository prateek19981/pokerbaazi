import React, { useEffect, useState } from 'react'
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './store-reward-address-screen.styles'
import { Button, CardView, CustomImage, ScreenHeader, CustomSafeAreaView } from '@components'
import { colors, Icon } from '@theme'
import { Device, images, ScrollView } from '@utils'

import { useNavigation } from '@react-navigation/core'
import { RewardsCommonModal } from '../rewards-common-modal/rewards-common-modal'
import { useStores } from '@models'

export interface StoreRewardAddressScreenProps {
  route: {
    params: any
  }
}

const ScreenID = 'StoreRewardAddressScreen'

export const StoreRewardAddressScreen: React.FunctionComponent<StoreRewardAddressScreenProps> = observer((props) => {

  const rootStore = useStores()
  const { successModalMessage, postRewardClaimDetails, isLoading, isDialogOpen, toggleDialog } = rootStore.MyRewardStore
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')

  const { modalData } = props.route?.params

  const navigation = useNavigation()

  const hideModal = () => {
    toggleDialog(ScreenID, false)
  }

  const showModal = (modalData, modalType) => {
    setData(modalData)
    setModalType(modalType)
  }

  const closeModal = () => {
    return null
  }

  const onSubmit = async (userAddress) => {

    const payload = {
      'reward_id': modalData.productId,
      ...userAddress
    }
    await postRewardClaimDetails(ScreenID, payload)
    toggleDialog(ScreenID, true)
  }

  useEffect(() => {
    if (successModalMessage[ScreenID]) {
      showModal(successModalMessage[ScreenID], 'successModal')
    }
  }, [successModalMessage[ScreenID]])

  return (
    <>
      <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
        <ScreenHeader
          title={'Address'}
        />
        <ScrollView>
          <CardView style={styles.AddressContainer}>
            <View style={styles.FullNameTagContainer}>
              <View style={styles.FullNameContainer}>
                <Text style={styles.FullNameText}>Full Name </Text>
                <Text style={styles.DefaultText}>( Default )</Text>
              </View>
              <View style={styles.AddressTagContainer}>
                <Text style={styles.AddressTag}>HOME</Text>
              </View>
            </View>
            <Text style={styles.Address}>H - R/34 Paradise Garden, Flat no - 2A, Block - B, Delhi, 110088</Text>
            <View style={styles.MobileContainer}>
              <Text style={styles.MobileText}>Mobile: </Text>
              <Text style={styles.MobileNo}>9999456778</Text>
            </View>
            <Button
              title={'CHANGE OR ADD NEW ADDRESS'}
              type="solid"
              containerStyle={styles.ChangeAddressButtonContainer}
              buttonStyle={styles.ChangeAddressButton}
              titleStyle={styles.ChangeAddressButtonText}
              onPress={() => {
              // @ts-ignore
                navigation.navigate('StoreRewardSelectAddressScreen', { modalData }) }
              }
            />
          </CardView>
          <View style={styles.EstimatedDeliveryTextContainer}>
            <Text style={styles.EstimatedDeliveryText}>ESTIMATED DELIVERY :  </Text>
            <Text style={styles.EstimatedDeliverySubText}>The item will be delivered in 7 - 10 days.</Text>
          </View>
          <CardView style={styles.ProductContainer}>
            <ImageBackground resizeMode={'stretch'}
              source={{ uri: modalData.backgroundImage3x }}
              style={styles.BackgroundImage}>
              <View style={styles.CrossIconContainer}>
                <TouchableOpacity activeOpacity={0.6} onPress={closeModal}>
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
          title={'CONTINUE'}
          type="solid"
          containerStyle={styles.ContinueButtonContainer}
          buttonStyle={styles.ContinueButton}
          titleStyle={styles.ContinueButtonText}
          onPress={onSubmit}
          loading={isLoading}
        />
      </CustomSafeAreaView>
      <RewardsCommonModal
        visible={isDialogOpen[ScreenID]}
        onShowModal={showModal}
        onHideModal={hideModal}
        type={modalType}
        claimData={data}
      />
    </>
  )
})
