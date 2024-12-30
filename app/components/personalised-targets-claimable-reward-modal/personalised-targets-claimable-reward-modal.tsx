import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'

import {
  CustomImage,
  CustomText,
  CustomView,
  PTActiveTargetItem,
  ReanimatedCarouselRef,
  SwipeModal,
  TinyCarouselReanimated
} from '@components'
import { PT_MODAL_SHOWN_ON_HOME_TYPES } from '@constants'
import { StoreRef, useStores } from '@models'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { getImage } from '@assets'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'
import { makeStyles } from './personalised-targets-claimable-reward-modal.styles'

const PersonalisedTargetModalItem = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { type, data, closeModal } = props
  const isTargetClaimable = type === PT_MODAL_SHOWN_ON_HOME_TYPES.CLAIMABLE

  const rewardAnimationRotation = useSharedValue('0deg')

  const rewardAnimationStyle = useAnimatedStyle(() => ({
    transform: [{rotateZ: rewardAnimationRotation.value}]
  }))

  useEffect(() => {
    if (isTargetClaimable) {
      rewardAnimationRotation.value = withSequence(
        withTiming('-15deg', {duration: 500}),
        withTiming('0deg', {duration: 1500, easing: Easing.elastic(10)})
      )
    }
    trackEventCleverTap(TRACK_EVENTS.PT_HOME_SCREEN_NUDGE_APPEARED, StoreRef.store?.AuthStore, {
      case: type,
      source: 'HOME'
    })
  }, [])

  return (<CustomView>
    <CustomView style={[styles.ModalHeaderImageContainer, styles.TreasureChestImageContainer]}>
      <Animated.Image source={getImage(isTargetClaimable ? 'image_treasure_chest' : 'image_target_illustration')} style={[isTargetClaimable ? styles.TreasureChestImage : styles.TargetIllustrationImage, rewardAnimationStyle]} resizeMode={'contain'} />
    </CustomView>
    <CustomView style={styles.HeaderContainer}>
      <CustomText style={styles.HeaderTitle}>{isTargetClaimable ? `${data.claimableRewardCount} ${data.claimableRewardCount > 1 ? 'Rewards' : 'Reward'} Unlocked` : type === PT_MODAL_SHOWN_ON_HOME_TYPES.ABOUT_TO_EXPIRE ? 'Mission Expires Soon' : 'Mission Expired'}</CustomText>
    </CustomView>
    <PTActiveTargetItem targetData={data} containerStyle={styles.TargetItem} onPressCallback={() => closeModal(type)} />
  </CustomView>)
}

export const PersonalisedTargetsClaimableRewardModal = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const carouselRef = useRef<ReanimatedCarouselRef>(null)

  const [isVisibleModal, setIsVisibleModal] = useState(false)

  const { targetsToShowInHomeScreenModal } = store.PersonalisedTargetStoreV2
  const { updateExpiredPersonalisedTargets, homeScreenFocused, closeAppDrawer } = store.AppStateStore

  useEffect(() => {
    if (targetsToShowInHomeScreenModal.length > 0) {
      setIsVisibleModal(true)
    }
    else {
      setIsVisibleModal(false)
    }
  }, [targetsToShowInHomeScreenModal])

  const closeModal = (): void => {
    setIsVisibleModal(false)
    updateExpiredPersonalisedTargets()
  }

  const onPressItem = (type): void => {
    closeModal()
    closeAppDrawer()
    trackEventCleverTap(TRACK_EVENTS.PT_HOME_SCREEN_NUDGE_CLICKED, store.AuthStore, {
      click_action: 'card',
      case: type,
      source: 'HOME'
    })
  }

  const renderItem = ({ item }): React.JSX.Element => {
    const { type, data } = item
    return <PersonalisedTargetModalItem type={type} data={data} closeModal={onPressItem} />
  }

  if (!homeScreenFocused) return null

  return (
    <SwipeModal
      tag={'PTBottomModal'}
      isVisible={isVisibleModal}
      onBackdropPress={closeModal}
      onModalHide={closeModal}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <CustomView style={[styles.Container, styles.TreasureChestImagePadding]}>
        <CustomView style={styles.ContentContainer}>
          <CustomImage source={getImage('image_pt_bottom_modal_bg')} style={styles.ModalBg} resizeMode={'stretch'} />
          {targetsToShowInHomeScreenModal.length === 1
            ? <PersonalisedTargetModalItem type={targetsToShowInHomeScreenModal[0].type} data={targetsToShowInHomeScreenModal[0].data} closeModal={onPressItem} />
            : <TinyCarouselReanimated
              carouselRef={carouselRef}
              items={targetsToShowInHomeScreenModal}
              renderItem={renderItem}
              autoplay={false}
              showPaginationDots={targetsToShowInHomeScreenModal.length > 1}
              paginationStyle={styles.PaginationDots}
              height={320}
              loop={false}
              paginationDotActiveScale={1.2}
              paginationDotInactiveScale={0.9}
              paginationActiveColor={colors.palette.white}
              paginationInactiveColor={colors.palette.white}
              carouselStyle={styles.CarouselStyle}
            />
          }
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
