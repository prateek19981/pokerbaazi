import { CardView, CustomFlashList, CustomImage, CustomText, CustomTouchableOpacity, CustomView, PTClaimedRewardItem } from '@components'
import { useTheme } from '@theme'
import React, { useRef } from 'react'
import { makeStyles } from './pt-claimed-reward-details.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { GAME_LIST_TYPE } from '@constants'
import { getImage } from '@assets'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const PTClaimedRewardDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const navigation = useNavigation()

  const { showHeader } = props || {}

  const { targetDetails, isLoadingPersonalisedTargetDetails } = store.PersonalisedTargetStoreV2

  const { claimedRewards = [], ptStatus, gameTypes } = targetDetails || {}

  const isPtExpired = (ptStatus !== 'active')

  const startPlayingAction = (): void => {
    store.OfcRewardsStore.updateShortOnCoinsModal(false)
    if (gameTypes.length === 1 && gameTypes[0].minigameTypeId === 16) {
      navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
    trackEventCleverTap(TRACK_EVENTS.PT_PLAY_NOW_REWARDS_CLICKED, store.AuthStore, {
      source: 'claimed_rewards'
    })
  }

  const EmptyView = () => (
    <CustomView style={styles.EmptyViewContainer}>
      <CustomImage resizeMode={'contain'} style={styles.EmptyViewIcon} source={getImage('image_treasure_chest')} />
      <CustomText style={styles.EmptyViewDetail}>{'No Claimed Rewards!'}</CustomText>
      <CustomText style={styles.EmptyViewInfo}>{'Play games and earn coins to claim rewards'}</CustomText>
    </CustomView>
  )

  const renderItem = ({ item }) => (
    <PTClaimedRewardItem targetData={item} />
  )

  const listKeyExtractor = useRef((_, index) => `target-summary-${index}`).current

  return (
    <CustomView style={styles.Container}>
      {showHeader && <CustomText style={styles.ClaimedRewardText}>{'Claimed Rewards'}</CustomText>}
      {!claimedRewards?.length
        ? <>{EmptyView()}</>
        : <CustomFlashList
          keyExtractor={listKeyExtractor}
          data={claimedRewards}
          renderItem={renderItem}
          contentContainerStyle={styles.ListContentContainer}
          isLoading={isLoadingPersonalisedTargetDetails}
        />
      }
      {!isPtExpired && <CardView style={styles.BottomCTAContainer}>
        <CustomTouchableOpacity style={styles.RepeatButton} onPress={startPlayingAction}>
          <CustomText style={styles.RepeatText}>{'Play Now'}</CustomText>
        </CustomTouchableOpacity>
      </CardView>}
    </CustomView>
  )
}