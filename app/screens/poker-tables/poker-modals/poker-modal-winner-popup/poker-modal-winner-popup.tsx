import React, { ForwardedRef, forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Image, View } from 'react-native'

import { CustomLottieView, ModalAnimation, ModalType, SwipeModal } from '@components'
import { colors } from '@theme'

import Celebration from './assets/golden-celebration.json'
import Rays from './assets/rays.json'
import { styles } from './poker-modal-winner-popup.styles'
import { useStores } from '@models'
import { AudioPlayer, images, Logger, SoundType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import ViewShot from 'react-native-view-shot'
import { config } from '@config'
import {
  InitialWinnerData,
  PokerModalWinnerPopupProps,
  PokerModalWinnerPopupRef,
  WinnerDataInterface,
  WinnerPopupType,
} from './poker-modal-winner-popup.types'
import { PokerModalWinnerPopupUtils } from './poker-modal-winner-popup.utils'
import { FooterButton, HandStrengthWinner, PotWinner } from './components'

export const PokerModalWinnerPopup = forwardRef((props: PokerModalWinnerPopupProps, ref: ForwardedRef<PokerModalWinnerPopupRef>) => {
  const { table } = props
  const store = useStores()

  const winnerModalRef = useRef(null)

  // references for lottie components
  const viewShotRef = useRef(null)
  const trophyRef = useRef(null)
  const chipRef = useRef(null)
  const sparklesRef = useRef(null)

  const [winnerData, setWinnerData] = useState<WinnerDataInterface>(InitialWinnerData)

  const { avatarImage, userNickname } = store.AuthStore

  const onModalHide = useRef(() => {
    trophyRef?.current?.reset()
    chipRef?.current?.reset()
    sparklesRef?.current?.reset()
    setWinnerData(InitialWinnerData)
  }).current

  const hide = useRef(() => {
    trackEventCleverTap(winnerData.handStrength ? TRACK_EVENTS.WINNER_HAND_STRENGTH_POPUP : TRACK_EVENTS.WINNER_BIG_POT_POPUP,
      store.AuthStore, {
        action: 'closed'
      }
    )
    winnerModalRef.current?.hide()
  }).current

  const play = useCallback(async (sound: SoundType) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO)
        await AudioPlayer.playSound(sound, true)
    } catch (err) {
      Logger.error('Cannot play sound: ', sound, err)
    }
  }, [table, store.isAppMinimized])

  const show = useRef((data: WinnerDataInterface) => {
    setWinnerData(data)
  }).current

  useEffect(() => {
    const { handStrength, message, potAmount } = winnerData

    if ((handStrength && message) || potAmount) {
      winnerModalRef?.current && winnerModalRef.current.show()
      play('bigWinnerPopup').then(() => {})

      if (handStrength && message) trophyRef?.current?.play()
      if (potAmount) chipRef?.current?.play()
      sparklesRef?.current?.play()
    }
  }, [winnerData])

  const onShare = useCallback(async () => {
    await PokerModalWinnerPopupUtils.share(store, viewShotRef, winnerData)
  }, [winnerData])

  const onDownload = useCallback(async () => {
    await PokerModalWinnerPopupUtils.download(store, viewShotRef, winnerData)
  }, [winnerData])

  const WinnerPopup = useCallback(() => {
    const { handStrength, message, potAmount, winnerPopupType } = winnerData

    if (handStrength && message && winnerPopupType === WinnerPopupType.BIG_HAND_STRENGTH) {
      return <HandStrengthWinner lottieRef={chipRef} userNickname={userNickname} avatarImage={avatarImage} winnerData={winnerData} />
    } else if (potAmount && winnerPopupType === WinnerPopupType.BIG_POT) {
      return <PotWinner lottieRef={chipRef} userNickname={userNickname} avatarImage={avatarImage} winnerData={winnerData} />
    } else return null
  }, [winnerData])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (winnerData.winnerPopupType === WinnerPopupType.NONE) {
    return null
  }

  return (
    <SwipeModal
      tag={'PokerModalWinnerPopup'}
      ref={winnerModalRef}
      showHeader={false}
      onBackdropPress={hide}
      backdropColor={colors.palette.black60}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      inOutAnimation={ModalAnimation.FADE}
      modalType={ModalType.REANIMATED}
      onModalHide={onModalHide}
    >
      <View>
        <CustomLottieView ref={sparklesRef} style={styles.SparklesCelebration} source={Celebration} autoPlay={false} loop={false} />
        <ViewShot ref={viewShotRef} style={styles.ShareView}>
          <Image style={styles.CongratulationsPopup} source={images.image_winner_congratulations} />
          <CustomLottieView style={styles.LightsCelebration} source={Rays} autoPlay={true} loop={true} />
          <WinnerPopup />
        </ViewShot>
        <View style={styles.ActionButtons}>
          <FooterButton onPress={onDownload} text={'Save'} iconImage={images.image_winner_save_to_gallery} />
          <FooterButton onPress={onShare} text={'Share'} iconImage={images.image_winner_share} />
        </View>
      </View>
    </SwipeModal>
  )
})
