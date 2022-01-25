import React, { useEffect, useRef, useState } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'

import { makeStyles } from './cashier-offers.styles'
import { translate } from '@translate'
import { images, trackCustomEvent } from '@utils'
import { OfferListItemNew } from './components/offer-list-item-new/offer-list-item-new'
import { config } from '@config'
import { useTheme } from '@theme'

const ITEM_HEIGHT = 124
const screenId = 'Offers'

export interface LobbyOffersProps {}

export const CashierOffers: React.FunctionComponent<LobbyOffersProps> = observer(() => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [refreshing, setRefreshing] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [isPromoCodesLoading, setIsPromoCodesLoading] = useState(true)

  const { getPromoCodes, allPromoCards } = rootStore.PromoCardStore
  const { getProfileDetails } = rootStore.UserStore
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
      <ScreenHeader
        title={'Offers'}
      />
      {/* Enter Coupon View */}
      <View style={styles.TopContainer}>
        <CardView style={styles.InputContainer}>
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
            style={{ color: colors.inverseBlackWhiteColor }}
          />
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            style={styles.ForgotPasswordView}
            onPress={() => applyForCoupon({ code: couponCode })}
          >
            <Text style={styles.ApplyText}>APPLY</Text>
          </TouchableOpacity>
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
