import { getImage, Lotties } from '@assets'
import { SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomLottieView,
  CustomLottieViewRef,
  CustomTouchableOpacity,
  CustomView,
  ReanimatedCarouselRef,
  Text,
  TinyCarouselReanimated
} from '@components'
import { StoreRef, useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { addCommasToNumber, DATE_FORMAT, Device, formatDate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { styles } from './trophy-cabinet-popup-modal.styles'

interface TrophyCabinetModalProps {
  img?: string
  tournament_name?: string
  no_of_participants?: number
  tournament_start_date?: string
  winnings: number
  user_rank: number
  triggerButtonAnimation?: () => void
}

const TrophyDetails = (props: TrophyCabinetModalProps) => {
  const { img, tournament_name, no_of_participants, tournament_start_date, winnings, user_rank, triggerButtonAnimation } = props
  const lottieRef = useRef<CustomLottieViewRef>(null)

  const boxScale = useSharedValue(0)
  const trophyHeight = useSharedValue(0)

  const boxStyle = useAnimatedStyle(() => ({
    transform: [{ scale: boxScale.value }]
  }))

  const trophyStyle = useAnimatedStyle(() => ({
    height: `${trophyHeight.value}%`,
    overflow: 'hidden'
  }))

  useEffect(() => {
    const timeOutID = setTimeout(() => {
      lottieRef?.current?.play()
    }, 1500)

    return () => {
      clearTimeout(timeOutID)
    }
  }, [])

  useEffect(() => {
    boxScale.value = withTiming(1, { duration: 800 }, () => {
      trophyHeight.value = withTiming(100, { duration: 600 }, () => {
        if (triggerButtonAnimation) {
          runOnJS(triggerButtonAnimation)()
        }
      })
    })
  }, [])

  return (
    <CustomView style={styles.CardContainer}>
      <CustomView style={styles.TrophyIconContainer}>
        <Animated.Image source={getImage('box_back_side')} style={[styles.TrophyIconBack, boxStyle]} />
        <Animated.Image source={{ uri: img }} style={[styles.TrophyImage, trophyStyle]} />
        <Animated.Image source={getImage('box_front_side')} style={[styles.BoxFrontImage, boxStyle]} />
        <CustomView style={styles.LottieViewContainer}>
          <CustomLottieView
            ref={lottieRef}
            style={styles.Confetti}
            source={Lotties.TrophyModalConfetti}
            resizeMode={'contain'}
            loop={false}
          />
        </CustomView>
      </CustomView>
      <Text numberOfLines={2} style={styles.TournamentName}>
        {tournament_name}
      </Text>
      <CustomView style={styles.WinnerInfoWrapper}>
        <CustomImageBackground source={getImage('brown_border')} style={styles.WonSectionBorderImg}>
          <CustomView style={styles.EntriesContainer}>
            <CustomImage source={getImage('trophy_star')} style={styles.EntriesImage} />
            <CustomView>
              <CustomFastText
                style={styles.EntriesNumber}
              >{`${addCommasToNumber(user_rank || 0)}/${addCommasToNumber(no_of_participants || 0)}`}</CustomFastText>
              <CustomFastText style={styles.EntriesText}>Entries</CustomFastText>
            </CustomView>
            <CustomImage source={getImage('trophy_star')} style={styles.EntriesImage} />
          </CustomView>
          <CustomView style={styles.DateContainer}>
            <CustomImage source={getImage('trophy_calendar')} style={styles.DateImage} />
            <CustomFastText style={styles.DateText}>{formatDate(tournament_start_date || '', DATE_FORMAT.MMM_DD_YYYY)}</CustomFastText>
          </CustomView>
        </CustomImageBackground>
        <CustomImageBackground source={getImage('trophy_won_bg')} style={styles.WonBackgroundImg}>
          <CustomFastText style={styles.WonText}>{`WON - ₹${addCommasToNumber(winnings || 0)}`}</CustomFastText>
        </CustomImageBackground>
      </CustomView>
    </CustomView>
  )
}
const aspectRatio = 360 / 472

export const TrophyCabinetModal = observer(() => {
  const bottomSheetRef = useRef<SwipeModalRef>(null)
  const [isVisible, setIsVisible] = useState(StoreRef?.store?.TrophyCabinetStore.shouldShowIngressModal)
  const navigation = useNavigation()
  const store = useStores()
  const userId = store.AuthStore.userId
  const touchableOpacityOpacity = useSharedValue(0)
  const carouselRef = useRef<ReanimatedCarouselRef>(null)

  const trophyList = store.AppStateStore.tournamentAwardDetails
  // const { isTournamentsDataAvailable, lastAddedSession, shouldShowIngressModal } = store.TrophyCabinetStore

  const touchableOpacityStyle = useAnimatedStyle(() => ({
    opacity: touchableOpacityOpacity.value
  }))

  const onClose = () => {
    bottomSheetRef.current?.hide()
    StoreRef.store?.AppStateStore.clearTournamentAwardDetails()
    setIsVisible(false)
  }

  const onPressNavigate = (screen: string, userId: number) => {
    trackEventCleverTap(TRACK_EVENTS.TROPHIES_HOMEPAGE_NUDGE_CLICKED, StoreRef.store?.AuthStore)
    onClose()
    screen && navigation.navigate(screen, userId)
  }

  const triggerButtonAnimation = () => {
    touchableOpacityOpacity.value = withTiming(1, { duration: 400 })
  }

  useEffect(() => {
    trackEventCleverTap(TRACK_EVENTS.TROPHIES_HOMEPAGE_NUDGE_APPEARED, StoreRef.store?.AuthStore)
  }, [])

  return (
    <SwipeModal
      isVisible={isVisible}
      showHeader={false}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContentContainerStyle}
      onModalHide={onClose}
      enableSwipe={true}
      onBackdropPress={onClose}
      animationOffset={350}
    >
      <CustomImageBackground
        source={getImage('trophy_share_background')}
        resizeMode={'cover'}
        imageStyle={{ width: Device.screenWidth, height: Device.screenWidth / aspectRatio }}
      >
        {trophyList.length > 1
          ? (
            <TinyCarouselReanimated
              carouselRef={carouselRef}
              items={trophyList}
              width={Device.screenWidth}
              height={Device.horizontalScale(340)}
              autoplay={false}
              loop={false}
              panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
              paginationActiveColor={'#FFFFFF'}
              paginationInactiveColor={'#FFFF16'}
              paginationDotInactiveScale={1}
              paginationDotActiveScale={1}
              paginationStyle={styles.Pagination}
              showPaginationDots={true}
              carouselStyle={styles.CarouselStyle}
              renderItem={({ item }) => <TrophyDetails {...item} triggerButtonAnimation={triggerButtonAnimation} />}
            />
          )
          : (
            <TrophyDetails {...trophyList[0]} triggerButtonAnimation={triggerButtonAnimation} />
          )}
      </CustomImageBackground>
      <Animated.View style={touchableOpacityStyle}>
        <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigate('TrophyAndCabinet', userId)}>
          <Text style={styles.Title}>Add Trophy to Cabinet</Text>
        </CustomTouchableOpacity>
      </Animated.View>
    </SwipeModal>
  )
})
