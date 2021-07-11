import React, { useRef, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, ScreenHeader } from '@components'
import { useStores } from '@models'

import { CashierOffersTopNavigator } from '../../navigation/cashier-offers-navigator'
import { styles } from './cashier-offers.styles'

const BUTTON_ACTIVE_OPACITY = 0.6

export interface LobbyOffersProps {}

export const CashierOffers: React.FunctionComponent<LobbyOffersProps> = observer(() => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()
  const { updateAppliedDepositCode } = rootStore.PaymentStore
  const { personalInformation } = rootStore.UserStore

  const [couponCode, setCouponCode] = useState('')

  const onChangeHandler = (text) => {
    setCouponCode(text)
  }

  const applyForCoupon = () => {
    if (couponCode) {
      updateAppliedDepositCode(couponCode)
      if (personalInformation.firstName && personalInformation.firstName !== 'none') {
        navigation.navigate('CashierAddCash', { couponApplied: true })
      } else {
        navigation.navigate('CashierAddName')
      }
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Offers'} />
      {/* Enter Coupon View */}
      <View style={styles.TopContainer}>
        <View style={styles.InputContainer}>
          <BetterInput
            placeholder={'Enter Coupon Code'}
            isAnimationRequired={false}
            autoFocus={false}
            containerStyle={{ flex: 1, borderBottom: 0 }}
            isUnderline={false}
            onChangeText={text => onChangeHandler(text)}
            ref={couponRef}
            value={couponCode}
            returnKeyType={'done'}
          />
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.ForgotPasswordView}
            onPress={() => applyForCoupon()}
          >
            <Text style={styles.ApplyText}>APPLY</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.TabsContainer}>
        <CashierOffersTopNavigator/>
      </View>
    </View>
  )
})
