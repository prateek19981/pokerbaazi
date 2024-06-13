import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './ofc-promotion-screen.styles'

import { GAME_LIST_TYPE } from '@constants'
import { useStores } from '@models'
import { OfcRewardClaimDialog } from '../components/bottom-sheets/ofc-reward-claim'
import { OfcRewardEligibleGamesDialog } from '../components/bottom-sheets/ofc-reward-eligible-games'
import { OfcRewardInfoDialog } from '../components/bottom-sheets/ofc-reward-info'
import { ShortOnCoinsModal } from '../components/bottom-sheets/short-on-coins-modal'
import { StakesTopNavigator } from '../../../navigation/ofp-rewards-navigator/stakes-top-navigator'
import { APP_REVIEW_MODULES, AppReview, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { DailyMissionsShimmer } from '../components/daily-missions-shimmer'

import { OfcInfoVideoModal } from '../components/bottom-sheets/ofc-info-video-modal'
import { Firestore } from '@services'

export interface OfcPromotionScreenProps {
  route: {
    params: {
      goBackRoute?: string
      goBackRouteParams?: any
      selectedCategory?: string
    }
  }
}

export interface slabsList{
  slabNo: number
  slabEnd: number
  slabStart: number
  cashbackPercent: number
  status: string
  hProgressPercentage: number
  availableCashback?: number
  vProgressPercentage: number
}

export interface OfcPromotionsDetailDataResponse {
  coinBalance: number
  ofcRewardEndsAt: string
  slabsList: slabsList[]
  categoriesList: {
    ofcPromotionCategory: string
    blinds: string
  }[]
  eligibleBlindsList: number[]
  vInitialProgress: number
}

export enum REWARD_STATUS {
  UNLOCKED = 'unlocked',
  LOCKED = 'locked',
  UPGRADED = 'upgraded',
}

export const OfcPromotionScreen = observer((props: OfcPromotionScreenProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()
  const store = useStores()
  const {
    fetchPromotionsDetail,
    showShortOnCoinsModal,
    updateShortOnCoinsModal,
    rewardInfoCount,
    updateRewardInfoCount,
    showEligibleRewardModal,
    updateEligibleRewardModal,
    selectedRedeemCategory,
    claimOfcRewards,
    selectedPromotionData,
    updatePromotionData,
    redeemPopupSlabValue,
    setRedeemPopupSlabValue,
    updateLoaderValue,
    showInfoVideoModal,
    updateInfoVideoModal,
    updateInfoToolTipCount,
    infoToolTipCount,
  } = store.OfcRewardsStore
  const { infoTileMaxViewCount } = store.AppStaticConfigStore.ofcRewardsConfig
  const { goBackRouteParams, goBackRoute, selectedCategory } = props.route.params
  const [showRewardInfo, updateRewardInfo] = useState(rewardInfoCount > 0)
  const [isLoading, setIsLoading] = useState(false)

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.goBack()
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', e => {
      e.preventDefault() // Prevent default action
      unsubscribe() // Unsubscribe the event on first call to prevent infinite loop
      if (goBackRoute) {
        navigation.goBack()
        navigation.navigate(goBackRoute, goBackRouteParams)
      } else {
        navigation.goBack()
      }
    })
  }, [])

  const startPlayingAction = () => {
    updateShortOnCoinsModal(false)
    navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
  }

  useEffect(() => {
    if (selectedPromotionData) {
      setIsLoading(false)
    }
  }, [selectedPromotionData])

  const fetchAndUpdateOfcViewCount = async () => {
    const firebaseUserData = await Firestore.getUserData()
    const ofcViewCount = firebaseUserData?.ofcRewardViewCount || 0
    updateInfoToolTipCount(ofcViewCount)
    if (ofcViewCount <= infoTileMaxViewCount) {
      const updatedCount = ofcViewCount + 1
      await Firestore.updateUserData({ ofcRewardViewCount: updatedCount })
      updateInfoToolTipCount(updatedCount)
    }
  }
  const fetchDetail = async (category, callback?: any) => {
    setIsLoading(true)
    callback && (await callback())
    const promotionsResponse = await fetchPromotionsDetail(category)
    if (promotionsResponse?.msg) {
      updatePromotionData(promotionsResponse.msg)
    }
  }

  useEffect(() => {
    (async () => {
      if (selectedCategory) {
        await fetchDetail(selectedCategory, infoToolTipCount <= infoTileMaxViewCount ? fetchAndUpdateOfcViewCount : null)
      }
    })()
  }, [selectedCategory])

  const redeemCategory = async () => {
    setRedeemPopupSlabValue(-1)
    updateLoaderValue(true)

    const response = await claimOfcRewards(selectedRedeemCategory || selectedCategory)
    if (response) {
      AppReview.reviewApp(APP_REVIEW_MODULES.OFP_REWARD_CLAIM)
      navigation.navigate('OfcClaimRewardPopup', {
        amount: selectedPromotionData.slabsList.find((item) => item.slabNo === redeemPopupSlabValue)?.availableCashback || 0,
        continueAction: () => {
          trackEventCleverTap(TRACK_EVENTS.OFCM_CONGRATS_CONTINUE_CLICKED, store.AuthStore, {
            stake_category: selectedRedeemCategory,
            points: selectedPromotionData.eligibleBlindsList
              .reduce((blindString, blind) => {
                return blindString + blind.toString() + ','
              }, '')
              .slice(0, -1),
          })
          navigation.navigate('OfcPromotionScreen', { selectedCategory: selectedRedeemCategory })
        },
      })
      if (selectedCategory === selectedRedeemCategory) {
        await fetchDetail(selectedRedeemCategory || selectedCategory)
      }
      updateLoaderValue(false)
    }
    else {
      updateLoaderValue(false)
    }
  }

  const calculateMsg = () => {
    const { slabsList, coinBalance } = selectedPromotionData
    if (redeemPopupSlabValue < slabsList.length && redeemPopupSlabValue > -1) {
      let cashback = 0
      cashback = slabsList[redeemPopupSlabValue]?.slabStart - coinBalance
      return `Earn ${cashback} coins more and redeem at ${slabsList[redeemPopupSlabValue].cashbackPercent}%`
    }
    return ''
  }
  // Commented this code due to YouTube video is available from the product side
  // const RightComponent = () => {
  //   return (
  //     <CustomTouchableOpacity onPress={() => updateInfoVideoModal(true)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
  //       <CustomImage source={getImage('info_white_outline')} style={styles.HeaderInfoStyle} />
  //     </CustomTouchableOpacity>
  //   )
  // }
  return (
    <View style={styles.ParentContainerStyle}>
      <ScreenHeader title={'OFP Rewards'} onBackButtonPress={onBackButtonPress}/>

      {isLoading ? (
        <DailyMissionsShimmer isFullScreen />
      ) : (
        <StakesTopNavigator selectedCategory={selectedCategory} />
      )}
      <ShortOnCoinsModal
        isVisible={showShortOnCoinsModal}
        onModalHide={() => {
          updateShortOnCoinsModal(false)
        }}
        playNowAction={startPlayingAction}
      />

      <OfcRewardInfoDialog
        isVisible={showRewardInfo}
        onModalHide={() => {
          updateRewardInfo(false)
          updateRewardInfoCount()
        }}
      />
      <OfcRewardEligibleGamesDialog
        isVisible={showEligibleRewardModal}
        onModalHide={() => {
          updateEligibleRewardModal(false)
        }}
        goToOfcLobbyAction={() => {
          updateEligibleRewardModal(false)
          navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
        }}
        eligiblePoints={selectedPromotionData.eligibleBlindsList}
        ofcPromotionCategory={selectedRedeemCategory}
      />
      <OfcRewardClaimDialog
        isVisible={redeemPopupSlabValue > 0}
        onModalHide={() => setRedeemPopupSlabValue(-1)}
        playMoreAction={() => {
          trackEventCleverTap(TRACK_EVENTS.OFCM_REDEEM_BS_BUTTON_CLICKED, store.AuthStore, {
            stake_category: selectedRedeemCategory,
            button: 'earn_more',
            cb_value: selectedPromotionData.slabsList.find((item) => item.slabNo === redeemPopupSlabValue)?.availableCashback || 0,
            current_coins: selectedPromotionData?.coinBalance,
            cb_percent: selectedPromotionData.slabsList.find((item) => item.slabNo === redeemPopupSlabValue)?.cashbackPercent || 0,
          })
          setRedeemPopupSlabValue(-1)
          navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
        }}
        redeemAction={() => {
          trackEventCleverTap(TRACK_EVENTS.OFCM_REDEEM_BS_BUTTON_CLICKED, store.AuthStore, {
            stake_category: selectedRedeemCategory,
            button: 'redeem',
            cb_value: selectedPromotionData.slabsList.find((item) => item.slabNo === redeemPopupSlabValue)?.availableCashback || 0,
            current_coins: selectedPromotionData?.coinBalance,
            cb_percent: selectedPromotionData.slabsList.find((item) => item.slabNo === redeemPopupSlabValue)?.cashbackPercent || 0,
          })
          redeemCategory()
        }}
        detailMsg={calculateMsg()}
        amount={selectedPromotionData.slabsList.find((item) => item.slabNo === redeemPopupSlabValue)?.availableCashback || 0}
        initialStage={selectedPromotionData.slabsList.filter((obj) => obj.status === REWARD_STATUS.LOCKED).length > 0}
      />
      <OfcInfoVideoModal
       isVisible={showInfoVideoModal}
       onModalHide={() => {
         updateInfoVideoModal(false)
       }}
       goToOfpLobbyAction ={() => {
         updateInfoVideoModal(false)
         navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
       }}
      />
    </View>
  )
})
