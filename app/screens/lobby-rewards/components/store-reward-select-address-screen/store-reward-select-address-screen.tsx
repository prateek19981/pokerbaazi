import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, FlatList, Animated, Easing } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './store-reward-select-address-screen.styles'
import { Button, CardView, CheckBox, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { images, isEmpty } from '@utils'
import { translate } from '@translate'
import { colors, Icon } from '@theme'
import { useNavigation } from '@react-navigation/core'
import { RewardsCommonModal } from '../rewards-common-modal/rewards-common-modal'
import { useStores } from '@models'

export interface StoreRewardSelectAddressScreenProps {
  route: {
    params: any
  }
}

const rewardsStoreAddresses = [
  {
    addressId: 1,
    fullName: 'Full Name',
    addressTag: 'Default',
    address: 'H - R/34 Paradise Garden, Flat no - 2A, Block - B, Delhi, 110088 ',
    addressType: 'Home',
    mobileNo: '9999456778'
  },
  {
    addressId: 2,
    fullName: 'Full Name',
    addressTag: '',
    address: 'H - R/34 Paradise Garden, Flat no - 2A, Block - B, Delhi, 110088',
    addressType: 'Home',
    mobileNo: '9999456778'
  },
  {
    addressId: 3,
    fullName: 'Full Name',
    addressTag: '',
    address: 'H - R/34 Paradise Garden, Flat no - 2A, Block - B, Delhi, 110088',
    addressType: 'Home',
    mobileNo: '9999456778'
  }
]

const ScreenID = 'MyRewards'

export const StoreRewardSelectAddressScreen: React.FunctionComponent<StoreRewardSelectAddressScreenProps> = observer(props => {

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isScreenLoading, setIsScreenLoading] = useState(false)
  const animatedValue = useRef([]).current

  const rootStore = useStores()
  const { successModalMessage, postRewardClaimDetails, isLoading, isDialogOpen, toggleDialog, fetchRewardsAddressList, resetAddress, defaultAddress, defaultOrAnyAvailableAddress, otherAddresses } = rootStore.MyRewardStore
  const [currentIndex, setCurrentIndex] = useState(defaultOrAnyAvailableAddress.isDefault ? 0 : null)
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')

  const { modalData } = props.route?.params

  const navigation = useNavigation()

  // useEffect(() => {
  //   (async () => {
  //     setIsScreenLoading(true)
  //     await fetchRewardsAddressList(ScreenID)
  //     setIsScreenLoading(false)
  //   })()
  //
  //   return () => {
  //     resetAddress()
  //   }
  // }, [])

  const hideModal = () => {
    toggleDialog(ScreenID, false)
  }

  const showModal = (modalData, modalType) => {
    setData(modalData)
    setModalType(modalType)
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

  // useEffect(() => {
  //   (async () => {
  //     setIsScreenLoading(true)
  //     // await fetchRewardsStoreProducts(ScreenID, filterRef.selectedFilter, 0)
  //     setIsScreenLoading(false)
  //   })()
  // }, [])

  const renderItem = useCallback(({ item, index }) => {

    const AnimatedBox = () => {
      if (!animatedValue[index]) {
        animatedValue[index] = new Animated.Value(0)
      }

      useEffect(() => {
        Animated.timing(animatedValue[index], {
          toValue: currentIndex === index ? 1 : 0,
          duration: 250,
          easing: Easing.linear,
          useNativeDriver: false,
        }).start()
      }, [currentIndex])

      const removeHandler = () => {
        console.log("Remove")
      }

      const editHandler = () => {
        // @ts-ignore
        navigation.navigate('StoreRewardAddressDetailScreen', {
          headerText: 'Edit Address',
          buttonText: 'SAVE ADDRESS'
        })
      }

      return (
        <Animated.View style={[
          styles.RemoveEditButtonContainer,
          {
            height: Animated.multiply(animatedValue[index], 72)
          },
          { opacity: animatedValue[index] },
        ]}>
          <Button
            title={'REMOVE'}
            type="solid"
            containerStyle={styles.RemoveButtonContainer}
            buttonStyle={styles.RemoveButton}
            titleStyle={styles.RemoveButtonText}
            onPress={removeHandler}
          />
          <Button
            title={'EDIT'}
            type="solid"
            containerStyle={styles.EditButtonContainer}
            buttonStyle={styles.EditButton}
            titleStyle={styles.EditButtonText}
            onPress={editHandler}
          />
        </Animated.View>
      )
    }

    const cardToggleHandler = (index) => {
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
      for (const obj in addressObj) {
        if (addressFields.includes(obj) && addressObj[obj]) {
          combinedAddress = combinedAddress.concat(addressObj[obj], ' ')
        }
      }
      return combinedAddress
    }

    return (
      <>
        {!isEmpty(defaultAddress) ? getOtherAddressHeader(index) : null}
        <CardView style={[styles.CheckBoxAddressContainer, { marginTop: index <= 1 ? 6 : 16 }]} isTouchable={true} onPress={() => cardToggleHandler(index)}>
          <CheckBox
            checkedIcon={<Icon name={'radio-checked'} size={15} color={colors.palette.green11} />}
            uncheckedIcon={<Icon name={'radio-unchecked'} size={15} color={colors.palette.blackFF} />}
            checkedColor={colors.palette.green11}
            uncheckedColor={colors.palette.blackFF}
            checked={currentIndex === index}
            containerStyle={styles.CheckBoxContainerStyle}
            onPress={() => cardToggleHandler(index)}
          />

          <View style={styles.AddressContainer}>
            <View style={styles.FullNameTagContainer}>
              <View style={styles.FullNameContainer}>
                <Text style={styles.FullNameText}>{item.fullName} </Text>
                {item.addressTag ? <Text style={styles.DefaultText}>{`( ${item.addressTag} )`}</Text> : null}
              </View>
              <View style={styles.AddressTagContainer}>
                <Text style={styles.AddressTag}>{item.addressLabel}</Text>
              </View>
            </View>
            <Text style={styles.Address}>{getCombinedAddress(item)}</Text>
            <View style={styles.MobileContainer}>
              <Text style={styles.MobileText}>Mobile: </Text>
              <Text style={styles.MobileNo}>{item.mobile}</Text>
            </View>
            <AnimatedBox/>
          </View>
        </CardView>
      </>
    )
  }, [currentIndex])

  const onRefresh = async () => {
    if (isRefreshing || isScreenLoading) return
    setIsRefreshing(true)
    // await fetchRewardsStoreProducts(ScreenID, filterRef.selectedFilter, 0)
    setIsRefreshing(false)
  }

  const listHeaderComponent = () => {
    return (
      <View style={styles.ListHeader}>
        <Text style={styles.ListHeaderText}>{isEmpty(defaultAddress) ? 'ADDRESS' : 'DEFAULT ADDRESS'}</Text>
      </View>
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
      <Button
        title={'ADD NEW ADDRESS'}
        type="solid"
        containerStyle={styles.AddNewAddressButtonContainer}
        buttonStyle={styles.AddNewAddressButton}
        titleStyle={styles.AddNewAddressButtonText}
        // @ts-ignore
        onPress={() => navigation.navigate('StoreRewardAddressDetailScreen', {})}
      />
      {isScreenLoading ? <LoadProgress visible={true}/> : <FlatList
        style={styles.ListContainer}
        contentContainerStyle={styles.ListContentContainer}
        keyExtractor={(item) => item.addressId}
        data={[defaultOrAnyAvailableAddress, ...otherAddresses].filter(value => Object.keys(value).length !== 0)}
        renderItem={renderItem}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
        ListHeaderComponent={listHeaderComponent}
        ListEmptyComponent={listEmptyComponent}
      />}
      <Button
        title={'CONTINUE'}
        type="solid"
        containerStyle={styles.ContinueButtonContainer}
        buttonStyle={styles.ContinueButton}
        titleStyle={styles.ContinueButtonText}
        onPress={onSubmit}
        loading={isLoading}
      />
      <RewardsCommonModal
        visible={isDialogOpen[ScreenID]}
        onShowModal={showModal}
        onHideModal={hideModal}
        type={modalType}
        claimData={data}
      />
    </View>
  )
})
