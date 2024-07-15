import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import { AnimatedNumber, CustomFastText, CustomImage, CustomTouchableOpacity, CustomView } from '@components'
import { TRACK_EVENTS, addCommasToNumber, trackEventCleverTap } from '@utils'
import { GAME_LIST_TYPE, getSlabsValue } from '@constants'
import { useTheme } from '@theme'
import { getImage } from '@assets'
import { useStores } from '@models'

import { RewardsResetTimer } from './components/rewards-reset-timer'
import { OfcRewardShimmer } from './components/ofc-reward-shimmer'
import { FAQComponent } from './faq-component'
import { OfcChildComponent } from './ofc-child-component'

import { makeStyles } from './stake-list-view.styles'

interface StakeListViewProps {
  selectedCategory: string
  fetchOfcDetailData: FunctionType
  selectedStack: string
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
    showLoader,
    setRedeemPopupSlabValue,
    updateSelectedRedeemCategory,
    infoToolTipCount
  } = store.OfcRewardsStore
  const { infoTileMaxViewCount } = store.AppStaticConfigStore.ofcRewardsConfig

  const { coinBalance, slabsList, vInitialProgress, userSelectedStake } = selectedPromotionData
  const slabsFirstValues = getSlabsValue(slabsList)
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
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={styles.ScrollViewContainer}>
        <View>
          <View style={styles.BannerContainer}>
            <View style={styles.BannerTopContainer}>
              {coinBalance > 0 ? (
                <View testID={'COIN_BALANCE'} style={styles.SubBannerContainer}>
                  <CustomImage style={styles.Currency} source={getImage('currency')} />
                  <View>
                    <AnimatedNumber
                      value={addCommasToNumber(coinBalance)}
                      height={42}
                      numberStyle={styles.BalanceText}
                      containerStyle={styles.FlexStart}
                      duration={1000}
                    />
                    <CustomTouchableOpacity style={styles.CoinBalanceContainer} onPress={onPressCoinBalance}>
                      <CustomFastText style={styles.CoinBalanceText}>Coin Balance</CustomFastText>
                      <CustomImage source={getImage('chevron_left')} style={styles.LeftArrow} />
                    </CustomTouchableOpacity>
                  </View>
                </View>
              ) : (
                <View style={styles.SubNewContainer}>
                  <CustomFastText style={styles.PlayToText}>{'Play to earn coins & win cashback!'}</CustomFastText>
                  <CustomTouchableOpacity
                    testID={'OFC_PLAY_NOW_BUTTON'}
                    style={styles.HeaderButtonContainer}
                    onPress={startPlayingAction}
                  >
                    <CustomFastText style={styles.HeaderButtonTitle}>{'Play Now'}</CustomFastText>
                    <OfcRewardShimmer />
                  </CustomTouchableOpacity>
                </View>
              )}
              <View style={styles.PineappleBackground}>
                <View style={styles.PineappleContainer}>
                  <CustomImage style={styles.PineApple} source={getImage('pineapple')} />
                </View>
              </View>
            </View>
            {infoToolTipCount <= infoTileMaxViewCount && (
              <CustomView>
                <CustomImage style={styles.OfpRewardBlockImage} source={getImage('ofp_reward_block')} />
              </CustomView>
            )}
          </View>
          <View style={styles.TimerContainer}>
              <RewardsResetTimer
                rewardEndsAt={selectedPromotionData?.ofcRewardEndsAt}
                timerEndsCallback={() => fetchOfcDetailData()}
                screenName={`OfcPromotionScreen-${selectedCategory}`}
              />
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
