import React, { useRef, useState } from 'react'
import { Keyboard, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { styles } from './cashier-offers.styles'
import { BetterInput, ScreenHeader } from '@components'
import { useStores } from '@models'
import { CashierOffersTopNavigator } from '../../navigation/cashier-offers-navigator'

const BUTTON_ACTIVE_OPACITY = 0.6

export interface LobbyOffersProps {
  route
}

export const CashierOffers: React.FunctionComponent<LobbyOffersProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()
  const { updateAppliedDepositCode } = rootStore.PaymentStore
  const { personalInformation } = rootStore.UserStore
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams

  /* comment these line to overcome the code clearing issue on add cash */

  // useEffect(() => {
  //   return () => {
  //     // if (goBackRoute === 'Cashier')
  //       // updateAppliedDepositCode(null)
  //   }
  // }, [])

  const [coupanCode, updateCoupanCode] = useState('')

  const keyboardHandler = () => {
    Keyboard.dismiss()
  }

  const onChangeHandler = (text) => {
    updateCoupanCode(text)
  }

  const applyForCoupan = () => {
    if (coupanCode) {
      updateAppliedDepositCode(coupanCode)
      if (personalInformation.firstName && personalInformation.firstName !== 'none') {
        navigation.navigate('CashierAddCash', { coupanApplied: true })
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
            value={coupanCode}
            returnKeyType={'done'}
          />
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.ForgotPasswordView}
            onPress={() => applyForCoupan()}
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
