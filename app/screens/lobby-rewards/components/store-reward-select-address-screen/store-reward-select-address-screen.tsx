import React, { useCallback, useEffect, useState } from 'react'
import { View, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { Button, CardView, CheckBox, CustomText, GenericErrorLottie, LoadProgress, Icon, ScreenHeader } from '@components'
import { images, isEmpty } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { useStores } from '@models'

import { AnimatedCard } from './components/animated-card'
import { RewardsCommonModal } from '../rewards-common-modal/rewards-common-modal'

import { styles } from './store-reward-select-address-screen.styles'

export interface StoreRewardSelectAddressScreenProps {
  route: {
    params: any
  }
}

const screenId = 'StoreRewardSelectAddress'

export const StoreRewardSelectAddressScreen: React.FunctionComponent<StoreRewardSelectAddressScreenProps> = observer(props => {

  const navigation = useNavigation()
  const store = useStores()
  const { successModalMessage, isLoading, isDialogOpen, defaultAddress, allAddresses, isRemoveLoader } = store.MyRewardStore

  const { modalData } = props?.route?.params || {}

  const [currentIndex, setCurrentIndex] = useState(null)
  const [addressId, setAddressId] = useState(defaultAddress.isDefault ? defaultAddress.addressId : '')
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')

  const hideModal = () => {
    store.MyRewardStore.toggleDialog(screenId, false)
  }

  const showModal = (modalData, modalType) => {
    setData(modalData)
    setModalType(modalType)
  }

  useEffect(() => {
    setCurrentIndex(isEmpty(defaultAddress) ? null : 0)
    setAddressId(isEmpty(defaultAddress) ? '' : defaultAddress.addressId)
  }, [defaultAddress])

  const onSubmit = async () => {
    await store.MyRewardStore.postRewardClaimDetails({ reward_id: modalData.productId, address_id: addressId })
  }

  useEffect(() => {
    if (successModalMessage[screenId]) {
      showModal(successModalMessage[screenId], 'successModal')
    }
  }, [successModalMessage[screenId]])

  const renderItem = useCallback(({ item, index }) => {

    const removeHandler = async (addressId: number) => {
      await store.MyRewardStore.postRewardAddressDelete({ address_id: addressId })

    }

    const editHandler = (addressItem: any) => {
      navigation.navigate('StoreRewardAddressDetailScreen', {
        headerText: 'Edit Address',
        buttonText: 'SAVE ADDRESS',
        addressObj: addressItem
      })
    }

    const cardToggleHandler = (index, selectedAddressId) => {
      setAddressId(selectedAddressId)
      setCurrentIndex(index)
    }

    const getOtherAddressHeader = (index) => {
      return (
        <>
          {index === 1 ? <View style={styles.ListHeader}>
            <CustomText style={styles.ListHeaderText}>OTHER ADDRESS</CustomText>
          </View> : null}
        </>
      )
    }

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
        {!isEmpty(defaultAddress) ? getOtherAddressHeader(index) : null}
        <CardView style={index <= 1 ? styles.CheckBoxAddressContainerTop : styles.CheckBoxAddressContainer} isTouchable={true} onPress={() => cardToggleHandler(index, item.addressId)}>
          <CheckBox
            checkedIcon={<Icon name={'radio-checked'} size={15} color={colors.palette.green11} />}
            uncheckedIcon={<Icon name={'radio-unchecked'} size={15} color={colors.palette.blackFF} />}
            checkedColor={colors.palette.green11}
            uncheckedColor={colors.palette.blackFF}
            checked={currentIndex === index}
            containerStyle={styles.CheckBoxContainerStyle}
            onPress={() => cardToggleHandler(index, item.addressId)}
          />

          <View style={styles.AddressContainer}>
            <View style={styles.FullNameTagContainer}>
              <View style={styles.FullNameContainer}>
                <CustomText style={styles.FullNameText}>{item.fullName} </CustomText>
              </View>
              <View style={styles.AddressTagContainer}>
                <CustomText style={styles.AddressTag}>{item.addressLabel.toUpperCase()}</CustomText>
              </View>
            </View>
            <CustomText style={styles.Address}>{getCombinedAddress(item)}</CustomText>
            <View style={styles.MobileContainer}>
              <CustomText style={styles.MobileText}>Mobile: </CustomText>
              <CustomText style={styles.MobileNo}>{item.mobile}</CustomText>
            </View>
            <AnimatedCard removeAddress={() => removeHandler(item.addressId)} editAddress = {() => editHandler(item)} cardToAnimate={currentIndex === index} />
          </View>
        </CardView>
      </>
    )
  }, [currentIndex, isRemoveLoader, defaultAddress])

  const ListHeaderComponent = () => {
    return (
      <>
        {
          allAddresses.length ? (
            <View style={styles.ListHeader}>
              <CustomText style={styles.ListHeaderText}>{isEmpty(defaultAddress) ? 'ADDRESS' : 'DEFAULT ADDRESS'}</CustomText>
            </View>
          ) : null
        }
        </>
    )
  }

  const ListEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noDataAvailableGenericText`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Select Address'}
      />
      {isRemoveLoader ? <LoadProgress visible={true} containerStyle={styles.Loader}/> : null}
      <Button
        title={'ADD NEW ADDRESS'}
        type="solid"
        containerStyle={styles.AddNewAddressButtonContainer}
        buttonStyle={styles.AddNewAddressButton}
        titleStyle={styles.AddNewAddressButtonText}
        onPress={() => navigation.navigate('StoreRewardAddressDetailScreen', {})}
      />
      <FlatList
        style={styles.ListContainer}
        contentContainerStyle={styles.ListContentContainer}
        keyExtractor={(item) => item.addressId}
        data={allAddresses}
        renderItem={renderItem}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
      />
      <Button
        title={'CONTINUE'}
        type="solid"
        containerStyle={styles.ContinueButtonContainer}
        buttonStyle={styles.ContinueButton}
        titleStyle={styles.ContinueButtonText}
        onPress={onSubmit}
        disabled={addressId?.length === 0}
        loading={isLoading}
      />
      <RewardsCommonModal
        visible={isDialogOpen[screenId]}
        onShowModal={showModal}
        onHideModal={hideModal}
        type={modalType}
        claimData={data}
      />
    </View>
  )
})
