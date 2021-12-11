import React, { useEffect, useRef, useState } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'

import { styles } from './cashier-offers.styles'
import { translate } from '@translate'
import { images, trackCustomEvent } from '@utils'
import { OfferListItem } from './components/offer-list-item/offer-list-item'
import { config } from '@config'

const ITEM_HEIGHT = 124
const screenId = 'Offers'

export interface LobbyOffersProps {}

export const CashierOffers: React.FunctionComponent<LobbyOffersProps> = observer(() => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()

  const [refreshing, setRefreshing] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [isPromoCodesLoading, setIsPromoCodesLoading] = useState(true)

  const { getPromoCodes, allPromoCards } = rootStore.PromoCardStore
  const { appliedDepositCode } = rootStore.PaymentStore
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const authDetails = rootStore.AuthStore

  useEffect(() => {
    (async () => {
      setIsPromoCodesLoading(true)
      await getPromoCodes(screenId, 'all', true)
      await getProfileDetails(screenId, ['personal_info'])
      setIsPromoCodesLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isPromoCodesLoading) return
    setRefreshing(true)
    await getPromoCodes(screenId, 'all', true)
    setRefreshing(false)
  }

  const onChangeHandler = (text) => {
    setCouponCode(text)
  }

  const applyForCoupon = ({ code = '', minDeposit = 0 }) => {
    if (code) {
      trackCustomEvent(
        authDetails,
        translate(`trackingEventNames.cashierOffersManualInputApplied`),
        {
          codeApplied: code,
          codeMinDeposit: minDeposit
        },
      )
      navigation.navigate('CashierAddCash', { couponApplied: code, couponMinDeposit: minDeposit })
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noOfferAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  const sendFirebaseEvent = () => {
    trackCustomEvent(
      authDetails,
      translate(`trackingEventNames.cashierOffersManualInputClicked`),
      { },
    )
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
            onFocus={sendFirebaseEvent}
          />
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            style={styles.ForgotPasswordView}
            onPress={() => applyForCoupon({ code: couponCode })}
          >
            <Text style={styles.ApplyText}>APPLY</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.TabsContainer}>
        {isPromoCodesLoading && !refreshing ? (
          <LoadProgress visible={true} />
        ) : (
          <FlatList
            onRefresh={onRefresh}
            refreshing={refreshing}
            data={allPromoCards}
            renderItem={({ item }) => {
              return (
                <OfferListItem
                  isApplied={item.isApplied}
                  code={item.code}
                  isExpired={item.isExpired}
                  expireOn={item.expireOn}
                  minDeposit={item.minDeposit}
                  coinCriteria={item.coinCriteria}
                  couponTag={item.couponTag}
                  description={item.description}
                  appliedDepositCode={appliedDepositCode}
                  applyForCoupon={applyForCoupon}
                />
              )
            }}
            keyExtractor={(item, index) => String(index)}
            contentContainerStyle={styles.FlatListContentContainer}
            getItemLayout={getItemLayout}
            ListEmptyComponent={listEmptyComponent}
          />
        )
        }
      </View>
    </View>
  )
})
