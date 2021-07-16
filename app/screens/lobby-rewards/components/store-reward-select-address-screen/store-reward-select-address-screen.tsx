import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, FlatList, Animated, Easing } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './store-reward-select-address-screen.styles'
import { Button, CardView, CheckBox, CustomSafeAreaView, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { translate } from '@translate'
import { colors, Icon } from '@theme'
import moment from 'moment'
import { useNavigation } from '@react-navigation/core'

export interface StoreRewardSelectAddressScreenProps {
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
  const [isLoading, setIsLoading] = useState(true)
  const [checkboxState, setCheckboxState] = useState(false)
  const animatedValue = useRef(new Animated.Value(0)).current
  const animatedIndex = useRef({ index: null }).current

  const navigation = useNavigation()

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      // await fetchRewardsStoreProducts(ScreenID, filterRef.selectedFilter, 0)
      setIsLoading(false)
    })()
  }, [])

  const removeHandler = () => {
    console.log("Remove")
  }

  const editHandler = () => {
    navigation.navigate('StoreRewardAddressDetailScreen', {
      headerText: 'Edit Address',
      buttonText: 'SAVE ADDRESS'
    })
  }

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: checkboxState ? 1 : 0,
      duration: 250,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start()
  }, [checkboxState])

  const renderItem = ({ item, index }) => {

    const AnimatedBox = () => (<Animated.View style={[
      styles.RemoveEditButtonContainer,
      {
        height: index === animatedIndex.index ? animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 72]
        }) : 0
      },
      { opacity: index === animatedIndex.index ? animatedValue : 0 },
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
    const cardToggleHandler = (index) => {
      animatedIndex.index = index
      setCheckboxState(!checkboxState)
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

    return (
      <>
        {getOtherAddressHeader(index)}
        <CardView style={[styles.CheckBoxAddressContainer, { marginTop: index <= 1 ? 6 : 16 }]}>
          <CheckBox
            checkedIcon={<Icon name={'radio-checked'} size={15} color={colors.palette.green11} />}
            uncheckedIcon={<Icon name={'radio-unchecked'} size={15} color={colors.palette.blackFF} />}
            checkedColor={colors.palette.green11}
            uncheckedColor={colors.palette.blackFF}
            checked={checkboxState}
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
                <Text style={styles.AddressTag}>{item.addressType}</Text>
              </View>
            </View>
            <Text style={styles.Address}>{item.address}</Text>
            <View style={styles.MobileContainer}>
              <Text style={styles.MobileText}>Mobile: </Text>
              <Text style={styles.MobileNo}>{item.mobileNo}</Text>
            </View>
            <AnimatedBox/>
          </View>
        </CardView>
      </>
    )
  }

  const onRefresh = async () => {
    if (isRefreshing || isLoading) return
    setIsRefreshing(true)
    // await fetchRewardsStoreProducts(ScreenID, filterRef.selectedFilter, 0)
    setIsRefreshing(false)
  }

  const listHeaderComponent = (index) => {
    return (
      <View style={styles.ListHeader}>
        <Text style={styles.ListHeaderText}>DEFAULT ADDRESS</Text>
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
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader
        title={'Select Address'}
      />
      <Button
        title={'ADD NEW ADDRESS'}
        type="solid"
        containerStyle={styles.AddNewAddressButtonContainer}
        buttonStyle={styles.AddNewAddressButton}
        titleStyle={styles.AddNewAddressButtonText}
        onPress={() => navigation.navigate('StoreRewardAddressDetailScreen', {})}
      />

      {isLoading ? <LoadProgress visible={true}/> : <FlatList
        style={styles.ListContainer}
        contentContainerStyle={styles.ListContentContainer}
        keyExtractor={() => Math.random().toString()}
        data={rewardsStoreAddresses}
        renderItem={renderItem}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
        ListHeaderComponent={listHeaderComponent}
        ListEmptyComponent={listEmptyComponent}
        // ListFooterComponent={listFooterComponent}
        // onEndReached={onEndReached}
        // onEndReachedThreshold={0.7}
      />}

      <Button
        title={'CONTINUE'}
        type="solid"
        containerStyle={styles.ContinueButtonContainer}
        buttonStyle={styles.ContinueButton}
        titleStyle={styles.ContinueButtonText}
        onPress={() => navigation.popToTop()}
      />
    </CustomSafeAreaView>
  )
})
