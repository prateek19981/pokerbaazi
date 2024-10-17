import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { ShareOptions } from 'react-native-share'
import { SplashShuffleLotties, Emojis, Throwables, getEmojiSource, getAvatarIcon, getAvatarImage } from '@assets'
import { base64Shuffled } from './assets/base64-shuffled'
import { PBShuffled, PBShuffledRef, SharedAssetUtils } from '@baazi-games/pb-shuffled'
import { config } from '@config'
import { useStores } from '@models'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'
import { CustomView, LoadProgress, PokerShuffledOverlay, PokerShuffledOverlayRef } from '@components'
import { CaptureShot, Device, generateBranchObjectLink, Logger, REDIRECTION_TYPE, RNShare,
  TRACK_EVENTS, trackEventCleverTap, requestImageStoragePermission } from '@utils'
import { styles } from './poker-shuffled.styles'
import { SavedSuccessfully, ShareChoicePopup, StayAndWatchPopup, WatchSavedStories, AccessRequiredBottomSheet } from './components'
import { BackHandler, NativeEventSubscription } from 'react-native'
import { SnackbarData } from 'app/models/toaster'
import { SNACKBAR_STATUS } from '@constants'

const sharedAssetUtils: SharedAssetUtils = {
  Lotties: {...SplashShuffleLotties, ...Emojis, ...Throwables},
  getEmojiSource,
  getAvatarIcon,
  getAvatarImage
}

export const PokerShuffled = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const {
    isShuffledWatchedOnce,
    hasSavedFrames,
    isShuffledCompletedOnce,
    isShuffledDataAvailable,
    userShuffledData,
    dataLoaded,
    // methods
    updateActiveFrameKey,
    saveFrameToUserDevice,
    updateIsShuffledWatchedOnce,
    updateIsShuffledCompletedOnce,
    toggleShowShuffled
  } = store.PokerShuffledStore

  const uuid = store.UserStore?.personalInformation?.uuid || ''

  const [isSavedStoriesToastWatched, setIsSavedStoriesToastWatched] = useState(false)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false) // state to track share modal open.
  const [isShareChoiceVisible, setIsShareChoiceVisible] = useState(false)
  const [isPermissionModalVisible, setIsPermissionModalVisible] = useState(false)
  const [isExitFlowRestrictionModalVisible, setIsExitFlowRestrictionModalVisible] = useState(false)
  const [isFramePaused, setIsFramePaused] = useState(false)
  const checkAudioPlay = store.isAppMinimized
  || isShareModalOpen
  || isShareChoiceVisible
  || isExitFlowRestrictionModalVisible
  || isPermissionModalVisible
  || isFramePaused

  const branchLinkRef = useRef<string>('')
  const branchWebLinkRef = useRef<string>('')
  const savedFrameRetryCount = useRef<number>(0) // using this as a retry flag for snapshotting, on android , snapshotting fails randomly.
  const isCheckingPermission = useRef(false)
  const interuptedCountRef = useRef<number>(0)
  const imageUriRef = useRef<string>('')
  const hardwareBackListener = useRef<NativeEventSubscription|null>(null)

  const prevChoice = useRef(true)
  const frameKeyRef = useRef<string>('') // current animating frame identifier
  const shuffledRef = useRef<PBShuffledRef | null>(null)
  const overlayRef = useRef<PokerShuffledOverlayRef | null>(null)

  const shareMessage = translate('shuffled.shareMessage')
  const shareGenericMessage = translate('shuffled.shareGenericMessage')

  const hidePbShuffled = (): void => { // exiting shuffled.
    updateIsShuffledWatchedOnce(true)
    interuptedCountRef.current = 0
    setIsSavedStoriesToastWatched(false)
    frameKeyRef.current = ''
    navigation.goBack()
  }

  const hideElementsForSnapshot = (): void => {
    overlayRef.current?.hideButtons()
    shuffledRef.current?.pauseShorts()
    shuffledRef.current?.hideIndicators()
  }
  const showElementsAfterSnapshot = (): void => {
    overlayRef.current?.showButtons()
    shuffledRef.current?.startShorts()
    shuffledRef.current?.showIndicators()
  }
  const takeSnapShot = async (): Promise<void> => {
    try {
      imageUriRef.current = await CaptureShot.captureScreen({
        format: 'jpg',
        result: 'data-uri', // gives base64 with headers
        quality: 0.8
      })
    } catch (e) {
      Logger.log('[shuffled]: error in view shot library', JSON.stringify(e))
    }
  }

  const showToast = (Component: React.ReactNode): void => {
    const snackbarData: SnackbarData = {
      id: 'shuffled-frame-watch',
      contentContainerCustomStyle: {
        borderWidth: 0
      },
      customComponent: Component,
      // next two parameters are not needed , just used for type sanity.
      status: SNACKBAR_STATUS.SUCCESS,
      error: 'shuffled.savedSuccessfully'
    }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  const onClosePress = (): void => {
    const isExitingAllowed =  isShuffledCompletedOnce || interuptedCountRef.current != 0
    if (isExitingAllowed) {
      // button in extra params
      trackEventCleverTap(TRACK_EVENTS.SHUFFLED_EXIT_CLICKED, store.AuthStore, {source: frameKeyRef?.current, button: 'close' })
      hidePbShuffled()
    } else {
      interuptedCountRef.current = interuptedCountRef.current + 1
      shuffledRef.current?.pauseShorts()
      setIsExitFlowRestrictionModalVisible(true)
    }
  }

  const onContinuePress = (): void => {
    setIsExitFlowRestrictionModalVisible(false)
    shuffledRef.current?.startShorts()
  }

  const onExitPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_EXIT_CLICKED, store.AuthStore, {source: frameKeyRef?.current, button: 'Exit' })
    hidePbShuffled()
  }

  const getBranchData = async (): Promise<void> => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        translate('shuffled.shuffled24Title'),
        translate('shuffled.shuffled24Title'),
        {
          redirection_type: REDIRECTION_TYPE.SCREEN,
          redirection_url: 'PokerShuffled'
        },
        translate('shuffled.branchShareReferFeature'),
        translate('shuffled.branchShareReferGenericChannel'),
        translate('shuffled.branchShareReferCampaign'),
        translate('shuffled.branchShareReferDesktopUrl')
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }

  const getBranchWebData = async (): Promise<void> => {
    if (!branchWebLinkRef.current) {
      const branchLinkWeData = await generateBranchObjectLink(
        translate('shuffled.shuffled24Title'),
        translate('shuffled.shuffled24Title'),
        {},
        translate('shuffled.branchShareReferFeature'),
        translate('shuffled.branchShareReferGenericChannel'),
        translate('shuffled.branchShareReferCampaign'),
        translate('shuffled.branchShareReferDesktopUrl'),
        `${config.SHUFFLED_WEB_URL}?uuid=${uuid}`
      )
      if (branchLinkWeData.url) {
        branchWebLinkRef.current = branchLinkWeData.url
      }
    }
  }

  const handleShareForWeb = async (): Promise<void> => {
    hideElementsForSnapshot()
    await getBranchWebData()
    const options: ShareOptions = {
      title: translate('shuffled.shuffled24Title'),
      subject: translate('shuffled.shuffled24Title'),
      url: base64Shuffled,
      failOnCancel: false,
      message: shareGenericMessage.replace('__LINK__', branchWebLinkRef.current)
    }
    try {
      setIsShareModalOpen(true)
      const result = await RNShare.open(options)
      if (result.success) {
        trackEventCleverTap(TRACK_EVENTS.SHUFFLED_STORY_SHARE, store.AuthStore, {mode: 'web_share', source: frameKeyRef?.current})
      }
      if (result.dismissedAction) {
        // dismissed share
      }
    } catch (e) {
      Logger.log('[shuffled]: Error in sharing for web', e)
    } finally {
      // show everything that was hidden or resume that was paused in execution.
      setIsShareModalOpen(false)
      showElementsAfterSnapshot()
    }
  }

  const handleShareForMobile = async (): Promise<void> => {
    hideElementsForSnapshot()
    if (!imageUriRef.current) {
      await takeSnapShot()
    }
    if (imageUriRef.current) {
      await getBranchData()
      const options: ShareOptions = {
        title: translate('shuffled.shuffled24Title'),
        subject: translate('shuffled.shuffled24Title'),
        url: imageUriRef.current,
        type: 'image/jpeg',
        failOnCancel: false
      }

      if (Device.isAndroid) {
        options.filename = `PokerBaazi-Shuffled-24-${frameKeyRef.current}`
        options.message = shareMessage.replace('__LINK__', branchLinkRef.current)
      }

      try {
        setIsShareModalOpen(true)
        const result = await RNShare.open(options)
        if (result.success) {
          trackEventCleverTap(TRACK_EVENTS.SHUFFLED_STORY_SHARE, store.AuthStore, {mode: 'single_share', source: frameKeyRef?.current})
        }
        if (result.dismissedAction) {
          // dismissed share
        }
      } catch (e) {
        Logger.log('[shuffled]: Error in sharing for mobile', e)
      } finally {
        // show everything that was hidden or resume that was paused in execution.
        setIsShareModalOpen(false)
      }
    }
    showElementsAfterSnapshot()
  }

  const onSharePress = async (isLastFrame: boolean): Promise<void> => {
    if (isLastFrame) {
      await handleShareForWeb()
    } else {
      if (isShuffledWatchedOnce) {
        hideElementsForSnapshot()
        await takeSnapShot()
        setIsShareChoiceVisible(true)
      } else {
        await handleShareForMobile()
      }
    }
  }

  const handleFrameSavingToDevice = async (): Promise<void> => {
    try {
      if (!imageUriRef.current) {
        await takeSnapShot()
      }
      if (imageUriRef.current) {
        const imageUriWithoutHeaders = imageUriRef.current.split?.(',')?.[1] || ''
        await saveFrameToUserDevice(frameKeyRef.current, imageUriWithoutHeaders, () => { showToast(<SavedSuccessfully/>)})
      }
    } catch (e) {
      Logger.log('[shuffled]: error in saving frame to device.', e)
      // on android this capture screen in this specific seanrio randomly throws without any reason. creating a retry fallback to handle.
      if (savedFrameRetryCount.current < 3) {
        savedFrameRetryCount.current = savedFrameRetryCount.current + 1
        await handleFrameSavingToDevice()
      } else {
        // could not saved toast here
      }
    }
  }

  const onSaveFramePress = async (): Promise<void> => {
    hideElementsForSnapshot()
    isCheckingPermission.current = true
    const permissionGranted = await requestImageStoragePermission()
    isCheckingPermission.current = false
    // ask permission.
    if (permissionGranted) {
      // permission given - handle saving to device.
      Logger.log('[shuffled]: permission for storage granted')
      await handleFrameSavingToDevice()
      savedFrameRetryCount.current = 0 // reseting the savedFrameRetry
      trackEventCleverTap(TRACK_EVENTS.SHUFFLED_SAVE_STATUS, store.AuthStore, {status: true, source: frameKeyRef?.current})
      showElementsAfterSnapshot()
    } else {
      Logger.log('[shuffled]: permission for storage denied')
      // permission not given - show modal. but not show element.
      setIsPermissionModalVisible(true)
    }
  }

  const onViewFramePress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_VIEW_ALL_SAVED, store.AuthStore)
    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_EXIT_CLICKED, store.AuthStore, {source: frameKeyRef?.current, button: 'View_Saved' })
    hidePbShuffled()
    store.ToasterStore?.removeSnackbar('shuffled-frame-watch')
    navigation.navigate('PokerShuffledSavedFrames', {fromShuffled: true})
  }

  const onPermissionModalHide = (): void => {
    setIsPermissionModalVisible(false)
    showElementsAfterSnapshot()
  }

  const onActiveIndexChanged = (index: number, frame: { key: string }, shortsCount: number ): void => {

    const isLastFrame = Boolean(index + 1 === shortsCount)
    const isIntroFrame =  Boolean(frame.key?.toLowerCase()?.includes('intro'))

    // clearing the tempfiles.
    imageUriRef.current && CaptureShot?.releaseCapture(imageUriRef.current)

    imageUriRef.current = ''
    frameKeyRef.current = frame?.key

    isLastFrame && updateIsShuffledCompletedOnce(true)
    isLastFrame && trackEventCleverTap(TRACK_EVENTS.SHUFFLED_COMPLETED, store.AuthStore, {source: frame.key, total_frames: shortsCount})

    if (!isShuffledDataAvailable) {
      // hide share for no shuffled.
      overlayRef.current?.resetShareButtonAnimation()
    } else {
      overlayRef.current?.setIsLastFrame(isLastFrame)
      overlayRef.current?.resetShareButtonAnimation()
      overlayRef.current?.animateShareButton(isIntroFrame)
    }
    updateActiveFrameKey(frame?.key)

    if (isShuffledWatchedOnce && hasSavedFrames && index === 0 && !isSavedStoriesToastWatched) {
      showToast(<WatchSavedStories onPress={onViewFramePress} />)
      setIsSavedStoriesToastWatched(true)
    }

    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_SCREEN_VIEWED, store.AuthStore, {source: frame.key, total_frames: shortsCount})
    trackEventCleverTap(TRACK_EVENTS.SHUFFLED_VIEWED, store.AuthStore, {
      current_frame_count: index + 1,
      percent_complete: Number(((index + 1) * 100 / shortsCount).toFixed(2)),
      total_frames: shortsCount
    })
  }

  const hideShareChoicePopup = (): void => {
    setIsShareChoiceVisible(false)
    showElementsAfterSnapshot()
  }

  const onFrameResume = (): void => {
    setIsFramePaused(false)
  }

  const onFramePause = (): void => {
    setIsFramePaused(true)
  }

  useEffect(() => {
    if (!hardwareBackListener.current) {
      hardwareBackListener.current = BackHandler.addEventListener('hardwareBackPress', () => {
        onClosePress()
        return true
      })
    }
    return (): void => {
      hardwareBackListener.current?.remove()
    }
  }, [])

  useEffect(() => {
    if (!isCheckingPermission.current || Device.isIOS) {
      if (checkAudioPlay) {
        prevChoice.current = overlayRef.current?.userPlayingChoice || false
        overlayRef?.current?.pauseAudio()
      }  else {
        if (prevChoice.current) {
          overlayRef?.current?.playAudio()
        } else {
          overlayRef?.current?.pauseAudio()
        }
      }
    }
  }, [ checkAudioPlay ])

  useEffect(() => {
    toggleShowShuffled(true)
    return () => {
      toggleShowShuffled(false)
    }
  }, [])

  if (!dataLoaded) {
    return ( <CustomView style={styles.ScreenContainer}>
      <LoadProgress/>
    </CustomView>)
  }

  if (!isShuffledDataAvailable) {
    return <CustomView style={styles.ScreenContainer}>
      <CustomView collapsable={false} style={styles.ShuffleContainer}>
        <PBShuffled
          ref={shuffledRef}
          data={userShuffledData}
          onFramePause={onFramePause}
          onFrameResume={onFrameResume}
          onActiveIndexChanged={onActiveIndexChanged}
          sharedAssetUtils={sharedAssetUtils}
        />
        <PokerShuffledOverlay
          ref={overlayRef}
          onSharePress={onSharePress}
          onClosePress={onClosePress}
          onSavePress={onSaveFramePress}
          onViewPress={onViewFramePress}
        />
      </CustomView>
    </CustomView>
  }

  return (
    <CustomView style={styles.ScreenContainer}>
      <CustomView collapsable={false} style={styles.ShuffleContainer}>
        <PBShuffled
          ref={shuffledRef}
          data={userShuffledData}
          onFramePause={onFramePause}
          onFrameResume={onFrameResume}
          onActiveIndexChanged={onActiveIndexChanged}
          sharedAssetUtils={sharedAssetUtils}
        />
        <PokerShuffledOverlay
          ref={overlayRef}
          onSharePress={onSharePress}
          onClosePress={onClosePress}
          onSavePress={onSaveFramePress}
          onViewPress={onViewFramePress}
        />
      </CustomView>
      <ShareChoicePopup
        isVisible={isShareChoiceVisible}
        hideShareChoicePopup={hideShareChoicePopup}
        onShareFull={handleShareForWeb}
        onShareSingle={handleShareForMobile}
      />
      <StayAndWatchPopup
        isVisible={isExitFlowRestrictionModalVisible}
        hideStayAndWatchPopup={onContinuePress}
        onContinue={onContinuePress}
        onExit={onExitPress}
      />
      <AccessRequiredBottomSheet isVisible={isPermissionModalVisible} hideModal={onPermissionModalHide}/>
    </CustomView>

  )
})
