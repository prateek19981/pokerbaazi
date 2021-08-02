import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { AnimatedCard } from './components/animated-card'
import { styles } from './store-reward-select-address-screen.styles'
import { Button, CardView, CheckBox, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { images, isEmpty } from '@utils'
import { translate } from '@translate'
import { colors, Icon } from '@theme'
import { RewardsCommonModal } from '../rewards-common-modal/rewards-common-modal'
import { useStores } from '@models'

export interface StoreRewardSelectAddressScreenProps {
  route: {
    params: any
  }
}

const screenId = 'StoreRewardSelectAddress'

export const StoreRewardSelectAddressScreen: React.FunctionComponent<StoreRewardSelectAddressScreenProps> = observer(props => {

  const rootStore = useStores()
  const { successModalMessage, postRewardClaimDetails, isLoading, isDialogOpen, toggleDialog, fetchRewardsAddressList, defaultAddress, defaultOrAnyAvailableAddress, postRewardAddressDelete, allAddresses, isRemoveLoader } = rootStore.MyRewardStore
  const [currentIndex, setCurrentIndex] = useState(null)
  const [addressId, setAddressId] = useState(defaultAddress.isDefault ? defaultAddress.addressId : '')
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')
  const { modalData } = props.route?.params

  const navigation = useNavigation()

  const hideModal = () => {
    toggleDialog(screenId, false)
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
    const payload = {
      'reward_id': modalData.productId,
      'address_id': addressId
    }
    await postRewardClaimDetails(screenId, payload)
  }

  useEffect(() => {
    if (successModalMessage[screenId]) {
      showModal(successModalMessage[screenId], 'successModal')
    }
  }, [successModalMessage[screenId]])

  const renderItem = useCallback(({ item, index }) => {

    const removeHandler = async (addressId: number) => {
      const payload = {
        'address_id': addressId
      }
      await postRewardAddressDelete(screenId, payload, async () => {
        await fetchRewardsAddressList(screenId)
      })
    }

    const editHandler = (addressItem: any) => {
      // @ts-ignore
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
            <Text style={styles.ListHeaderText}>OTHER ADDRESS</Text>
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
        <CardView style={[styles.CheckBoxAddressContainer, { marginTop: index <= 1 ? 6 : 16 }]} isTouchable={true} onPress={() => cardToggleHandler(index, item.addressId)}>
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
                <Text style={styles.FullNameText}>{item.fullName} </Text>
              </View>
              <View style={styles.AddressTagContainer}>
                <Text style={styles.AddressTag}>{item.addressLabel.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.Address}>{getCombinedAddress(item)}</Text>
            <View style={styles.MobileContainer}>
              <Text style={styles.MobileText}>Mobile: </Text>
              <Text style={styles.MobileNo}>{item.mobile}</Text>
            </View>
            <AnimatedCard removeAddress={() => removeHandler(item.addressId)} editAddress = {() => editHandler(item)} cardToAnimate={currentIndex === index} />
          </View>
        </CardView>
      </>
    )
  }, [currentIndex, isRemoveLoader, defaultAddress])

  const listHeaderComponent = () => {
    return (
      <>{allAddresses.length !== 0 ? <View style={styles.ListHeader}>
        <Text style={styles.ListHeaderText}>{isEmpty(defaultAddress) ? 'ADDRESS' : 'DEFAULT ADDRESS'}</Text>
      </View> : null}</>
    )
  }

  const listEmptyComponent = () => (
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
      {isRemoveLoader ? <View style={styles.Loader}><LoadProgress visible={true}/></View> : null}
      <Button
        title={'ADD NEW ADDRESS'}
        type="solid"
        containerStyle={styles.AddNewAddressButtonContainer}
        buttonStyle={styles.AddNewAddressButton}
        titleStyle={styles.AddNewAddressButtonText}
        // @ts-ignore
        onPress={() => navigation.navigate('StoreRewardAddressDetailScreen', {})}
      />
      <FlatList
        style={styles.ListContainer}
        contentContainerStyle={styles.ListContentContainer}
        keyExtractor={(item) => item.addressId}
        data={allAddresses}
        renderItem={renderItem}
        ListHeaderComponent={listHeaderComponent}
        ListEmptyComponent={listEmptyComponent}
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
