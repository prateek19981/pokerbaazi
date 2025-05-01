import React, { forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { CustomFastText, CustomImage, CustomLottieView, CustomLottieViewRef, ModalAnimation, SwipeModal, SwipeModalRef } from '@components'
import { getImage, Lotties } from '@assets'
import { styles } from './poker-modal-power-up.styles'
import { colors } from '@theme'
import Reanimated, { FadeIn, FadeOut, interpolate, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated'
import { BlockPlayer, BlockPlayerRef } from '../../poker-table-view/blocks'
import { useGamePoints } from '../../poker-table-view/import/use-game-points'
import { IAICMemberData, PokerTableType, useStores } from '@models'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { POWER_UP_DURATION } from '../../poker-table-view/blocks/block-player/components/aic-power-up-badge'
import { AudioPlayer, Logger, SoundType } from '@utils'
import { config } from '@config'

export interface PokerModalAicPowerUpRef {
  show: () => void
  hide: () => void
}

interface PokerModalAicPowerUpProps {
  table: PokerTableType
}

const TIMELINE_INPUT_RANGE = [0, 1, 2, 3]
const SCALE_OUTPUT_RANGE = [1, 1, 1.2, 0.5]
const OPACITY_OUTPUT_RANGE = [0, 1, 0.8, 0]
const PERIMETER_POINTS_COUNT = 100
const INITIAL_BORDER_OPACITY = 0.5
export const POWER_UP_FINISH_DURATION = POWER_UP_DURATION * 1.4

export const PokerModalPowerUp = forwardRef((props: PokerModalAicPowerUpProps, ref: Ref<PokerModalAicPowerUpRef>) => {

  const { table } = props

  const store = useStores()

  const blockPlayerRef = useRef<BlockPlayerRef>(null)
  const selfPowerUpModalRef = useRef<SwipeModalRef>(null)
  const selfPowerUpLottieRef = useRef<CustomLottieViewRef>(null)

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const timeline = useSharedValue<number>(0)
  const borderOpacity = useSharedValue<number>(INITIAL_BORDER_OPACITY)
  const blocksNotInitialized = useSharedValue<boolean>(false)

  const points = useGamePoints(table.id, table?.numberOfSeats || 6, table?.numberOfCards || 2, PERIMETER_POINTS_COUNT)

  const show = useCallback(() => {
    setIsVisible(true)
    timeline.value = withTiming(1, {}, () => {
      timeline.value = withDelay(POWER_UP_DURATION, withTiming(2, {}, () => {
        timeline.value = withTiming(3)
      }))
    })
    setTimeout(() => {
      const aicData: IAICMemberData = {
        isOpponent: false,
        showPowerUpAnimation: true,
        powerUpAnimationEnded: !table.isOFC,
        aicActiveMember: true,
        membershipExpiryDate: '',
        isPowerActive: true,
        powerUpEndTime: ''
      }
      blockPlayerRef.current?.setAICData(aicData)
    }, POWER_UP_FINISH_DURATION)
  }, [table])

  const hide = useRef(() => {
    selfPowerUpModalRef.current?.hide()
    timeline.value = 0
    borderOpacity.value = INITIAL_BORDER_OPACITY
    table?.c?.fireAnimationEvent('table-check-power-up-status', {})
  }).current

  const powerUpTextAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(timeline.value, TIMELINE_INPUT_RANGE, SCALE_OUTPUT_RANGE)
    const opacity = interpolate(timeline.value, TIMELINE_INPUT_RANGE, OPACITY_OUTPUT_RANGE)
    return {
      transform: [{ scale }],
      opacity
    }
  })

  const ofpPowerUpTextAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(timeline.value, TIMELINE_INPUT_RANGE, OPACITY_OUTPUT_RANGE)
    return {
      opacity
    }
  })

  const powerUpBorderAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(timeline.value, TIMELINE_INPUT_RANGE, OPACITY_OUTPUT_RANGE)
    return {
      opacity: !opacity ? 0 : borderOpacity.value
    }
  })

  useEffect(() => {
    if (isVisible) {
      const gameState = table?.c?.gameState
      const currentUser = gameState?.userSeats.find(seat => seat.seatId === gameState?.userSeatId)
      if (!currentUser) return
      const { username, stake, avatarId, activeAvatar, avatarExternalImage } = currentUser
      blockPlayerRef.current?.setAvatar(avatarId as number, activeAvatar, avatarExternalImage as string)
      blockPlayerRef.current?.setUsername(username)
      blockPlayerRef.current?.setBalance(PokerGameUtils.getFormattedGameBalance(stake, gameState.gameBigBlind, table.isStackBB))
      blockPlayerRef.current?.setVisibility(true)
      const aicData: IAICMemberData = {
        isOpponent: false,
        showPowerUpAnimation: true,
        powerUpAnimationEnded: false,
        aicActiveMember: true,
        membershipExpiryDate: '',
        isPowerActive: false,
        powerUpEndTime: ''
      }
      blockPlayerRef.current?.setAICData(aicData)
      blockPlayerRef.current?.setLbRank(table.lbCurrentRank || 0)
      borderOpacity.value = withRepeat(withTiming(1), -1, true)
    }
    return () => {
      AudioPlayer.stopAudio('aicSelfPowerUp')
    }
  }, [isVisible])

  useImperativeHandle(ref, () => ({ show, hide }))

  const play = useRef((sound: SoundType, force = false) => {
    try {
      if (store.PokerTables.isSoundSelected && !store.isAppMinimized && config.ENABLE_AUDIO) {
        AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      Logger.error(`Cannot play sound: ${err}`, err)
    }
  }).current

  const onAnimationLoaded = useRef(() => {
    selfPowerUpLottieRef.current?.play()
    play('aicSelfPowerUp', true)
  }).current

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      ref={selfPowerUpModalRef}
      isVisible={true}
      showHeader={false}
      containerStyle={styles.Modal}
      modalStyle={styles.ModalStyle}
      backdropColor={colors.palette.black0090}
      inOutAnimation={ModalAnimation.FADE}
      animationOutDuration={10}
      onModalHide={() => setIsVisible(false)}
    >
      <CustomLottieView
        source={table.isOFC ? Lotties.AicOfpSelfPowerUp : Lotties.AicSelfPowerUp}
        autoPlay={true}
        loop={false}
        ref={selfPowerUpLottieRef}
        onAnimationLoaded={onAnimationLoaded}
        onAnimationFinish={hide}
        style={styles.LottieView}
      />
      <Reanimated.View entering={FadeIn} style={[styles.PowerUpTextContainer, table.isOFC && styles.PowerUpOfpTextContainer, table.isOFC ? ofpPowerUpTextAnimatedStyle : powerUpTextAnimatedStyle]}>
        <CustomFastText style={styles.PowerUpText}>POWERUP</CustomFastText>
        <CustomFastText style={[styles.PowerUpText, styles.PowerUpActiveText]}>ACTIVE</CustomFastText>
      </Reanimated.View>
      <Reanimated.View style={[styles.PowerUpContainer, powerUpBorderAnimatedStyle]}>
        <CustomImage style={styles.PowerUpBorder} contentFit={'contain'} source={getImage('aic_self_power_up_border')} />
        <CustomImage style={styles.PowerUpBorder} contentFit={'contain'} source={getImage('aic_self_power_up_border')} />
      </Reanimated.View>
      <Reanimated.View entering={FadeIn} exiting={FadeOut} style={table.isOFC ? styles.BlockPlayerContainerOFC : styles.BlockPlayerContainer}>
        <BlockPlayer ref={blockPlayerRef} point={points.seats[0]} blocksNotInitialized={blocksNotInitialized} table={table} />
      </Reanimated.View>
    </SwipeModal>
  )
})

PokerModalPowerUp.displayName = 'PokerModalPowerUp'
