import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomLottieView, CustomLottieViewRef, CustomText, CustomTouchableOpacity, CustomView, LoadProgress, ScreenHeader } from '@components'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { TRACK_EVENTS, addCommasToNumber, images, trackEventCleverTap } from '@utils'
import { ScrollView } from 'react-native-gesture-handler'

import { makeStyles } from './all-ofc-screen.styles'

import { getImage } from '@assets'
import { useStores } from '@models'
import ThugLife from './assets/thug-life.json'
import { OfcBlock } from './components/ofc-block'
import { RewardsResetTimer } from './components/rewards-reset-timer'
import { RewardListShimmer } from './components/reward-list-shimmer'

const coinIconMapping = {
  micro: 'image_ofc_micro',
  low: 'image_ofc_low',
  mid: 'image_ofc_mid',
  high: 'image_ofc_high',
  vip: 'image_ofc_vip',
  nano: 'image_ofc_nano',

}
interface OfcPromotionsDataResponse {
  totalCashReward: number
  ofcRewardEndsAt: string
  list: {
    blinds: string
    ofcPromotionCategory: string
    ofcPromotionName: string
  }[]
}

export const AllOfcScreen = (props) => {
  const { colors } = useTheme()
  const navigation = useNavigation()
  const store = useStores()
  const { fetchAllPromotions } = store.OfcRewardsStore
  const [isLoading, setIsLoading] = useState(true)
  const isFocused = useIsFocused()

  const [animationCount, setAnimationCount] = useState(0)
  const [promotionsData, setPromotionsData] = useState<OfcPromotionsDataResponse>({
    totalCashReward: 0,
    ofcRewardEndsAt: '',
    list: [],
  })
  const lottieRef = useRef<CustomLottieViewRef>(null)

  const styles = makeStyles(colors)
  const { goBackRouteParams, goBackRoute } = props?.route?.params || {}

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.goBack()
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  const onPressLifetimeCashback = () => {
    trackEventCleverTap(TRACK_EVENTS.OFCM_LIFETIME_CB_CLICKED, store.AuthStore, {
      total_cb_value: promotionsData?.totalCashReward,
    })
    navigation.navigate('OfcAllCashRewards')
  }

  const playLottieAgain = () => {
    if (animationCount < 1) {
      lottieRef?.current?.play()
      setAnimationCount(animationCount + 1)
    }
  }

  useEffect(() => {
    (async () => {
      if (isFocused) {
        setIsLoading(true)
        await fetchAllOfcPromotions()
        setIsLoading(false)
        setAnimationCount(0)
      }
      else {
        return null
      }
    })()
  }, [isFocused])

  const fetchAllOfcPromotions = async () => {
    const promotionsResponse = await fetchAllPromotions()
    if (promotionsResponse?.msg) {
      setPromotionsData(promotionsResponse.msg)
    }
  }
  return (
    <View style={styles.ParentContainerStyle}>
      <ScreenHeader title={'OFP Rewards'} onBackButtonPress={onBackButtonPress} />
      {isLoading ? (
        <RewardListShimmer isFullScreen />
      ) : (
        <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={styles.SubContainer}>
          <View style={styles.BannerContainer}>
            <View style={styles.SubBannerContainer}>
              <CustomImage style={styles.CashMoneyIcon} source={getImage('image_cash_money_rupee')} />
              <View style={styles.headerStyle}>
                <CustomText style={styles.BalanceText}>{addCommasToNumber(Math.round(promotionsData?.totalCashReward) || 0)}</CustomText>
                <CustomTouchableOpacity style={styles.CoinBalanceContainer} onPress={onPressLifetimeCashback}>
                  <CustomText style={styles.CoinBalanceText}>Lifetime Cashback</CustomText>
                  <CustomImage tintColor={colors.palette.white} source={images['image_kyc_arrow_down']} style={styles.headerImageStyle} />
                </CustomTouchableOpacity>
              </View>
            </View>
            <View style={styles.LottieBackground}>
              <CustomLottieView ref={lottieRef} onAnimationFinish={playLottieAgain} style={styles.LottieView} source={ThugLife} autoPlay={true} loop={false} />
            </View>
          </View>

          <RewardsResetTimer
          screenName={'AllOfcScreen'}
            rewardEndsAt={promotionsData?.ofcRewardEndsAt}
            titleStyle={styles.titleStyle}
            timerEndsCallback={() => fetchAllOfcPromotions()}
          />

          <CustomView style={styles.listMarginTop}>
            {promotionsData?.list.map((item, index) => {
              return (
                <OfcBlock
                  key={index}
                  blinds={item.blinds}
                  ofcPromotionName={item.ofcPromotionName}
                  ofcPromotionCategory={item.ofcPromotionCategory}
                  imageName={coinIconMapping[item.ofcPromotionCategory.toLowerCase()] || 'image_ofc_micro'}
                />
              )
            })}
          </CustomView>
        </ScrollView>
      )}
    </View>
  )
}
