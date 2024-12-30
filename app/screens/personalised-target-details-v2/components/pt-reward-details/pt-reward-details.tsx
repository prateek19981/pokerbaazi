import { CardView, CustomFlashList, CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon, PTRewardItem, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import React, { useRef, useState } from 'react'
import { makeStyles } from './pt-reward-details.styles'
import { getImage } from '@assets'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { GAME_LIST_TYPE, PT_MODAL_TYPES } from '@constants'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const PTRewardDetails = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const navigation = useNavigation()

  const { targetDetails, openPtModal, isLoadingPersonalisedTargetDetails } = store.PersonalisedTargetStoreV2

  const { activeRewards = [], gameTypes, targetId, ptStatus } = targetDetails || {}

  const isPtExpired = (ptStatus !== 'active')

  const startPlayingAction = (): void => {
    if (gameTypes.length === 1 && gameTypes[0].minigameTypeId === 16) {
      navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE })
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
    trackEventCleverTap(TRACK_EVENTS.PT_PLAY_NOW_REWARDS_CLICKED, store.AuthStore, {
      source: 'all_rewards'
    })
  }

  const onClaim = (milestoneData, isShort, ptModalType): void => {
    if (isShort) {
      openPtModal(ptModalType)
    } else {
      openPtModal(PT_MODAL_TYPES.CLAIM_MODAL, { milestoneData, targetDetails })
    }
    trackEventCleverTap(TRACK_EVENTS.PT_CLAIM_BUTTON_CLICKED, store.AuthStore, {
      claim_status: !isShort
    })
  }

  const openPtDetailsModal = (type, data = {}) => {
    openPtModal(type, data)
    trackEventCleverTap(TRACK_EVENTS.PT_REWARD_LISTING_INFO_CLICKED, store.AuthStore, {
      info_button: 'unlock_rewards',
      source: 'PersonalisedTargetDetails'
    })
  }

  const ListHeaderComponent = () => (
    <CustomView style={styles.UnlockRewardsTextContainer}>
      <CustomText style={styles.UnlockRewardsText}>{'Unlock Rewards with Coins'}</CustomText>
      <CustomTouchableOpacity onPress={() => openPtDetailsModal(PT_MODAL_TYPES.UNLOCK_REWARDS)}>
        <CustomImage source={getImage('image_question_mark_circle')} resizeMode={'contain'} style={styles.UnlockRewardsIcon} />
      </CustomTouchableOpacity>
    </CustomView>
  )

  const renderItem = ({ item }) => (
    <PTRewardItem targetData={item} isPtExpired={isPtExpired} earnedDetails={targetDetails} onClaim = {onClaim} />
  )

  const listKeyExtractor = useRef((_, index) => `target-details-${index}`).current

  return (
    <CustomView style={styles.Container}>
      <CustomFlashList
        keyExtractor={listKeyExtractor}
        // stickyHeaderIndices={[2]}
        data={activeRewards}
        // isRefreshing={isRefreshing}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainer}
        ListHeaderComponent={!isPtExpired ? ListHeaderComponent : null}
        // onRefresh={onRefresh}
        isLoading={isLoadingPersonalisedTargetDetails}
        // refreshControl={<RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh}/>}
      />
      {!isPtExpired && <CardView style={styles.BottomCTAContainer}>
        <CustomTouchableOpacity style={styles.RepeatButton} onPress={startPlayingAction}>
          <CustomText style={styles.RepeatText}>{'Play Now'}</CustomText>
        </CustomTouchableOpacity>
      </CardView>}
    </CustomView>
  )
})