import React, { memo, useEffect, useRef } from 'react'
import { Animated, Easing } from 'react-native'
import { styles } from '../store-reward-select-address-screen.styles'
import { Button } from '@components'

interface AnimatedCardProps {
  removeAddress: (val) => {}
  addressItem: any
  currentIndex: number
  index: number
}

export const AnimatedCard: React.FunctionComponent<AnimatedCardProps> = memo((props) => {

  console.log("Props", props)
  const { removeAddress, addressItem, currentIndex, index } = props
  const animatedValue = new Animated.Value(0)

  Animated.timing(animatedValue, {
    toValue: 1,
    duration: 250,
    easing: Easing.linear,
    useNativeDriver: false,
  }).start()

  const removeHandler = (addressId: number) => {
    removeAddress(addressId)
    // const payload = {
    //   'address_id': addressId
    // }
    // await postRewardAddressDelete(screenId, payload, async () => {
    //   await fetchRewardsAddressList(screenId)
    // })
  }

  const editHandler = (addressItem: any) => {
    // @ts-ignore
    navigation.navigate('StoreRewardAddressDetailScreen', {
      headerText: 'Edit Address',
      buttonText: 'SAVE ADDRESS',
      addressObj: addressItem
    })
  }

  return (
    <Animated.View style={[
      styles.RemoveEditButtonContainer,
      {
        height: Animated.multiply(animatedValue, 72)
      },
      { opacity: animatedValue },
    ]}>
      <Button
        title={'REMOVE'}
        type="solid"
        containerStyle={styles.RemoveButtonContainer}
        buttonStyle={styles.RemoveButton}
        titleStyle={styles.RemoveButtonText}
        onPress={() => removeHandler(addressItem.addressId)}
      />
      <Button
        title={'EDIT'}
        type="solid"
        containerStyle={styles.EditButtonContainer}
        buttonStyle={styles.EditButton}
        titleStyle={styles.EditButtonText}
        onPress={() => editHandler(addressItem)}
      />
    </Animated.View>
  )
})
