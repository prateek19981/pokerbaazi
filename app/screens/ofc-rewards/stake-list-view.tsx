import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'

import { AnimatedNumber, CustomImage, CustomLottieView, CustomLottieViewRef, CustomText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { ScrollView } from 'react-native-gesture-handler'
import { makeStyles } from './stake-list-view.styles'

import { getImage } from '@assets'
import { GAME_LIST_TYPE } from '@constants'
import { useStores } from '@models'
import ThugLife from './assets/thug-life.json'
import { OfcRewardShimmer } from './components/ofc-reward-shimmer'
import { RewardsResetTimer } from './components/rewards-reset-timer'
import { FAQComponent } from './faq-component'
import { OfcChildComponent } from './ofc-child-component'
import { TRACK_EVENTS, addCommasToNumber, trackEventCleverTap } from '@utils'

interface StakeListViewProps {
  selectedCategory: string
  fetchOfcDetailData?: FunctionType
  selectedStack: string
}
const getSlabsValue = (slabList: Array<any>) => {
  return slabList
    .reduce((slabFirstValues, slabItem) => {
      return slabFirstValues + slabItem.slabStart.toString() + ','
    }, '')
    .slice(0, -1)
}
export const StakeListView: React.FunctionComponent<StakeListViewProps> = observer((props: StakeListViewProps) => {
  const { colors } = useTheme()
  const store = useStores()
  const navigation = useNavigation()

  const styles = makeStyles(colors)
  const { selectedCategory, fetchOfcDetailData, selectedStack } = props
  const {
    selectedPromotionData,
    selectedRedeemCategory,
    updateEligibleRewardModal,
    showLoader,
    setRedeemPopupSlabValue,
    updateSelectedRedeemCategory,
  } = store.OfcRewardsStore

  const { coinBalance, slabsList, vInitialProgress, userSelectedStake } = selectedPromotionData

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const [animationCount, setAnimationCount] = useState(0)

  const playLottieAgain = () => {
    if (animationCount < 1) {
      lottieRef?.current?.play()
      setAnimationCount(animationCount + 1)
    }
  }

  useEffect(() => {
    if (selectedRedeemCategory === selectedCategory) {
      setAnimationCount(0)
    }
  }, [selectedRedeemCategory])

  const slabsFirstValues = getSlabsValue(slabsList)
  const onPressEligibleStacks = () => {
    trackEventCleverTap(TRACK_EVENTS.OFCM_ELIGIBLESTAKES_CLICKED, store.AuthStore, {
      points: selectedStack,
    })
    updateEligibleRewardModal(true)
  }
  const onPressCoinBalance = () => {
    trackEventCleverTap(TRACK_EVENTS.OFCM_COINSBAL_CLICKED, store.AuthStore, {
      stake_category: selectedCategory,
      slabs: slabsFirstValues,
    })
    navigation.navigate('OfcRewardsCoinBalance', { category: selectedCategory })
  }

  const startPlayingAction = () => {
    trackEventCleverTap(TRACK_EVENTS.OFCM_STARTPLAYING_CLICKED, store.AuthStore, {
      stake_category: selectedCategory,
      slabs: slabsFirstValues,
    })
    navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
  }

  if (selectedRedeemCategory !== selectedCategory || selectedRedeemCategory !== userSelectedStake) return null

  return (
    <View style={styles.Container}>
      <RewardsResetTimer
        screenName={`OfcPromotionScreen-${selectedCategory}`}
        rewardEndsAt={selectedPromotionData?.ofcRewardEndsAt}
        timerEndsCallback={() => fetchOfcDetailData()}
      />

      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={styles.ScrollViewContainer}>
        <View>
          <View style={styles.BannerContainer}>
            {coinBalance > 0 ? (
              <View testID={'COIN_BALANCE'} style={styles.SubBannerContainer}>
                <CustomImage style={styles.Currency} source={getImage('currency')} />
                <View>
                  <AnimatedNumber
                    value={addCommasToNumber(coinBalance)}
                    height={38}
                    numberStyle={styles.BalanceText}
                    containerStyle={styles.FlexStart}
                    duration={1000}
                  />
                  <CustomTouchableOpacity style={styles.CoinBalanceContainer} onPress={onPressCoinBalance}>
                    <CustomText style={styles.CoinBalanceText}>Coin Balance</CustomText>
                    <CustomImage source={getImage('chevron_left')} style={styles.LeftArrow} />
                  </CustomTouchableOpacity>
                  <CustomTouchableOpacity
                    onPress={onPressEligibleStacks}
                    style={styles.GamesEligibleContainer}
                  >
                    <CustomText style={styles.GamesEligibleText}>Eligible Stakes</CustomText>
                    <CustomImage style={styles.InfoIcon} source={getImage('info')} />
                  </CustomTouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.SubNewContainer}>
                <CustomText style={styles.PlayToText}>{'Play to earn coins & win cashback!'}</CustomText>
                <CustomTouchableOpacity testID={'OFC_PLAY_NOW_BUTTON'} style={styles.HeaderButtonContainer} onPress={startPlayingAction}>
                  <CustomText style={styles.HeaderButtonTitle}>{'Play Now'}</CustomText>
                  <OfcRewardShimmer />
                </CustomTouchableOpacity>
              </View>
            )}

            <View style={styles.LottieBackground}>
              <View style={styles.LottieContainer}>
                <CustomLottieView
                  ref={lottieRef}
                  onAnimationFinish={playLottieAgain}
                  style={styles.LottieView}
                  source={ThugLife}
                  autoPlay={true}
                  loop={false}
                />
              </View>
            </View>
          </View>
          <View>
            <OfcChildComponent
              vInitialProgress={vInitialProgress}
              redeemCategory={(slabNo) => {
                updateSelectedRedeemCategory(selectedCategory)
                setRedeemPopupSlabValue(slabNo)
              }}
              listItems={slabsList}
              coinBalance={coinBalance}
            />
          </View>
        </View>
        <View style={styles.FaqContainer}>{!showLoader && <FAQComponent stakeCategory={selectedCategory} points={selectedStack} />}</View>
      </ScrollView>
    </View>
  )
})
