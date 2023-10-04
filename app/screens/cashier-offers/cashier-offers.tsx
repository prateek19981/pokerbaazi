import React, { useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomText, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { OfferListItemNew } from './components/offer-list-item-new'

import { makeStyles } from './cashier-offers.styles'

const ITEM_HEIGHT = 124
const screenId = 'Offers'

export interface LobbyOffersProps {}

export const CashierOffers: React.FunctionComponent<LobbyOffersProps> = observer(() => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [refreshing, setRefreshing] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [isPromoCodesLoading, setIsPromoCodesLoading] = useState(true)

  const { getPromoCodes, allPromoCards } = store.PromoCardStore
  const { getProfileDetails } = store.UserStore
  const { appliedDepositCode } = store.PaymentStore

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
    const regex = /^(?:[A-Za-z0-9]+|\d+)$/
    if (regex.test(text) || text === '') setCouponCode(text)
  }

  const applyForCoupon = async ({ code = '', minDeposit = 0 }) => {
    if (code) {
      trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_APPLIED, store.AuthStore, {
        clicked_item_text: 'Apply',
        deposit_code: code
      },
      )
      trackCustomEventFirebase(TRACK_EVENTS.CASHIER_OFFERS_MANUAL_INPUT_APPLIED, store.AuthStore, {
        codeApplied: code,
        codeMinDeposit: minDeposit
      },
      )
      const result = await store.PromoCardStore.checkPromoCard(code)
      const { code: couponCode, min_deposit: couponMinDeposit } = result || {}
      couponCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_SUCCESS, store.AuthStore, {
        clicked_item_text: 'Apply',
        deposit_code: couponCode
      })
      if (couponCode) {
        navigation.navigate('CashierAddCash', { couponApplied: couponCode, couponMinDeposit })
      }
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
    trackCustomEventFirebase(TRACK_EVENTS.CASHIER_OFFERS_MANUAL_INPUT_CLICKED, store.AuthStore)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Offers'} />

      {/* Enter Coupon View */}
      <View style={styles.TopContainer}>
        <CardView style={styles.InputCardContainer}>
          <BetterInput
            placeholder={'Enter Coupon Code'}
            isAnimationRequired={false}
            autoFocus={false}
            containerStyle={styles.InputContainer}
            isUnderline={false}
            onChangeText={text => onChangeHandler(text)}
            ref={couponRef}
            value={couponCode}
            returnKeyType={'done'}
            onFocus={sendFirebaseEvent}
            style={styles.Input}
            maxLength={25}
            keyboardType={Device.OS === 'ios' ? 'ascii-capable' : 'visible-password'}
          />
          <CustomTouchableOpacity style={styles.ForgotPasswordView} onPress={() => applyForCoupon({ code: couponCode })}>
            <CustomText style={[styles.ApplyText, couponCode && styles.ApplyTextEnabled]}>APPLY</CustomText>
          </CustomTouchableOpacity>
        </CardView>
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
                <OfferListItemNew
                  code={item.code}
                  minDeposit={item.minDeposit}
                  description={item.description}
                  coinCriteria={item.coinCriteria}
                  expireOn={item.expireOn}
                  tournamentName={item.tournamentName}
                  couponTag={item.couponTag}
                  shouldNavigateToAddCash={true}
                  maxBonus={item.maxBonus}
                  tournamentStartDate={item?.tournamentStartDate}
                  appliedDepositCode={appliedDepositCode}
                />
              )
            }}
            keyExtractor={(item, index) => (item?.code || String(index))}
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
