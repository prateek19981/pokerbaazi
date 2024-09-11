import React, { useState, useRef, useCallback, useEffect } from 'react'
import {
  CustomView,
  CustomPressable,
  CustomFastText,
  CustomScrollView,
  ScreenHeader,
  EmailDialog,
  LoadProgress
} from '@components'
import { styles } from './raise-a-bug.styles'
import { BackHandler, Keyboard, KeyboardAvoidingView, NativeEventSubscription } from 'react-native'
import {
  RaiseABugCategoryList,
  RaiseABugUpload,
  MediaFileList,
  RaiseABugScreenHeader,
  RaiseABugDescriptionInputBox,
  BugReportedStatusView,
  RaiseABugPlayerList,
  RaiseABugUploadingModal,
  BugUploadCancelChoice,
  RaiseABugBackPromptModal
} from './components'
import {
  RAISE_A_BUG_CATEGORIES,
  MAX_CHARACTERS_ALLOWED,
  MIN_CHARACTERS_REQUIRED, RAISE_A_BUG_NAVIGATION_FROM,
  EMAIL_SUCCESS_MODAL_TYPE
} from '@constants'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import { Device, PACK_VERSION, TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface RaiseABugProps {
  route?: {
    params?: {
      from: RAISE_A_BUG_NAVIGATION_FROM
      handInfo: {
        handId: string| number
        tableId: string| number
        stakeBB: string| number
        gameType: string
        miniGamesTypeId?: string
        tournamentId?: string
        handReplayerLink?: string
        pointValue: string
      }
      playerDetails: Array<{
        username: string
        avatarId?: string
      }>
    }
  }
}
interface BugRequestRequestJson {
  category: string
  description: string
  hand_id: string
  game_info: {
    table_id: string
    game_type: string
    minigames_type_id?: string
    stake_bb?: string
    tournament_id?: string
    hand_replayer_link?: string
    point_value?: string
  }
  device_info: {
    ip?: string
    os_name?: string
    os_version?: string
    device_name?: string
    device_type?: string
  }
  other_info: {
    app_version?: string
  }
  reported_users_list?: Array<string>
  media_files?: Array<string>
}

const CenterComponent = <RaiseABugScreenHeader />

const removeDuplicateUsernames = (arr: {username: string} []) => {
  if (!Array.isArray(arr)) return []
  const uniqueUsernames = new Set()
  return arr.filter(item => {
    if (uniqueUsernames.has(item.username)) {
      return false
    }
    uniqueUsernames.add(item.username)
    return true
  })
}

export const RaiseABug = observer((props: RaiseABugProps) => {

  const { from, handInfo, playerDetails } = props.route?.params || {}

  const navigation = useNavigation()
  const store = useStores()
  const emailVerified = store?.UserStore?.personalInformation?.emailVerified || 0
  const {
    submitBugsWithMedia,
    submitBugs,
    cancelUploads,
    isUploading: isUploadingToServer,
    isGoBackModalVisible,
    updateIsGoBackModalVisible: showGoBackModal,
    updateIsDescriptionFilled,
  } = store?.RaiseABugStore || {}

  const isCanceledUpload = useRef(false)
  const scrollRef = useRef(null)
  const [isCancelBugUploadVisible, setIsCancelBugUploadVisible] = useState(false)
  const [isEmailDialogVisible, setIsEmailDialogVisible] = useState(!emailVerified)
  const [activeCategory, setActiveCategory] = useState<''|RAISE_A_BUG_CATEGORIES>('')
  const [description, setDescription] = useState('')
  const [mediaFiles, setMediaFiles] = useState<MediaFileList>([])
  const [isUploading, setIsUploading] = useState(false)
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)
  const [isBugSubmitSuccessful, setIsBugSubmitSuccessful] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedUsers, setSelectedUsers] = useState<{ username: string }[]>([])

  const characterCount = description.length
  const isDescriptionNotEmpty = description?.length > 0
  const isDescriptionFilled = description?.length >= MIN_CHARACTERS_REQUIRED
  const isRedirectedFromTable = from === RAISE_A_BUG_NAVIGATION_FROM.TABLE
  const filteredPlayerList = removeDuplicateUsernames(playerDetails?.filter(item => item.username !== store.AuthStore?.userNickname) || [])
  const isPlayerListVisible = !!(activeCategory === RAISE_A_BUG_CATEGORIES.GAMEPLAY && filteredPlayerList?.length)
  const isBackPropmtModalVisible = isGoBackModalVisible && !isFormSubmitted && !isLoading
  const isSubmitButtonEnabled = isDescriptionFilled && !isUploading && (
    activeCategory === RAISE_A_BUG_CATEGORIES.TECHNICAL ||
    (activeCategory === RAISE_A_BUG_CATEGORIES.GAMEPLAY && selectedUsers.length))

  const renderLeftComponent = useCallback(() => ( isFormSubmitted ? <></> : undefined ), [isLoading, isFormSubmitted])

  const emailDialogPlaceholders = {
    heading: translate('raiseABug.verifyEmailHeading'),
    subHeading: translate('raiseABug.verifyEmailDescription')
  }

  const onPressSubmit = async () => {
    setIsLoading(true)
    const ip = await Device.getIP()
    const deviceName = await Device.getDeviceName()
    const deviceInfo = {
      ip,
      os_name: Device.OS,
      os_version: Device.systemVersion,
      device_name: deviceName,
      device_type: 'mobile'
    }
    const payload: BugRequestRequestJson = {
      category: activeCategory,
      description,
      device_info: deviceInfo,
      game_info: {
        table_id: String(handInfo?.tableId),
        game_type: handInfo?.gameType || '',
        hand_replayer_link: ''
      },
      hand_id: String(handInfo?.handId),
      other_info: {
        app_version: PACK_VERSION
      }
    }
    if (handInfo?.gameType === 'OFP') {
      payload.game_info.point_value = String(handInfo?.pointValue)
    } else {
      payload.game_info.minigames_type_id = String(handInfo?.miniGamesTypeId) || '',
      payload.game_info.stake_bb = String(handInfo?.stakeBB)
    }
    if (handInfo?.tournamentId) {
      payload.game_info.tournament_id = String(handInfo.tournamentId)
    }
    if (activeCategory === RAISE_A_BUG_CATEGORIES.GAMEPLAY && selectedUsers.length) {
      payload.reported_users_list = selectedUsers.map(item => item.username)
    }

    const filteredMedia = mediaFiles.map(item => ({
      file_name: item.fileName,
      file_uri: item.uri,
      file_size: item.fileSize,
      file_type: item.type
    }))

    trackEventCleverTap(TRACK_EVENTS.REPORT_ISSUE_SUBMIT_CLICKED, store.AuthStore, {
      category_name: activeCategory,
      reportee: store?.AuthStore?.userNickname || '',
      uploadDocs: mediaFiles.length ? 'yes' : 'no'
    })
    const success = mediaFiles.length
      ? await submitBugsWithMedia(payload, filteredMedia)
      : await submitBugs(payload)

    if (success) {
      setIsBugSubmitSuccessful(success)
      trackEventCleverTap(TRACK_EVENTS.REPORT_ISSUE_SUBMITTED, store.AuthStore)
    }
    if (!isCanceledUpload.current) {
      setIsFormSubmitted(true)
      setActiveCategory('')
      setDescription('')
      setMediaFiles([])
      setIsCancelBugUploadVisible(false)
    }

    setIsLoading(false)
    isCanceledUpload.current = false
  }

  const handleUploadCancel = () => {
    setIsCancelBugUploadVisible(true)
  }
  const onUploadCancelConfirm = () => {
    isCanceledUpload.current = true
    cancelUploads()
    setIsCancelBugUploadVisible(false)
  }
  const onUploadCancelRejected = () => {
    setIsCancelBugUploadVisible(false)
  }

  const onGoBackConfirm = () => {
    showGoBackModal(false)
    onBackPress()
  }
  const onGoBackCancelled = () => {
    showGoBackModal(false)
  }

  const scrollToEnd = () => {
    scrollRef?.current && scrollRef.current?.scrollToEnd({ animated: true })
  }

  const onChangeText = useRef((inputText: string) => {
    if (inputText.length !== MAX_CHARACTERS_ALLOWED) {
      setDescription(inputText)
    }
  }).current

  const onPressCategoryItem = useRef((item: RAISE_A_BUG_CATEGORIES) => {
    setActiveCategory(item)
  }).current

  const onBackPress = useRef(() => {
    Keyboard.dismiss()
    navigation.goBack()
    isRedirectedFromTable && navigation.navigate('PokerTableMain',
      { openTableIds: null, disableAnimation: true, hideHandHistoryModal: false })
  }).current

  const handleBackPress = () => {
    Keyboard.dismiss()
    if (isDescriptionNotEmpty) {
      showGoBackModal(true)
    } else {
      onBackPress()
    }
  }

  const onModalHide = () => {
    setIsEmailDialogVisible(!(emailVerified))
  }

  useFocusEffect(React.useCallback(() => () =>  setIsFormSubmitted(false), []))

  useEffect(() => {
    let backHandler: NativeEventSubscription
    const isBackHandlerRequired = isUploadingToServer || isDescriptionNotEmpty
    const backAction = () => {
      if (isBackHandlerRequired) {
        isUploadingToServer ? handleUploadCancel() : showGoBackModal(true)
      }
      return isBackHandlerRequired
    }
    if (isBackHandlerRequired) {
      backHandler = BackHandler.addEventListener('hardwareBackPress', backAction)
    } else {
      backHandler?.remove()
    }
    // cleanup
    return () => backHandler?.remove()
  }, [isUploadingToServer, isDescriptionNotEmpty])
  useEffect(() => {
    updateIsDescriptionFilled(isDescriptionNotEmpty)
  }, [isDescriptionNotEmpty])
  return (
    <>
      <ScreenHeader leftComponent={renderLeftComponent()} centerComponent={CenterComponent} onBackButtonPress={handleBackPress} />
      {
        (isLoading && !mediaFiles.length)
          ? <LoadProgress/>
          : !isFormSubmitted
            ? (
              <>
                <EmailDialog
                  enableBackdrop={false}
                  isVisible={isEmailDialogVisible}
                  onModalHide={onModalHide}
                  onBackButtonPress={onBackPress}
                  placeHolders={emailDialogPlaceholders}
                  successModalType={EMAIL_SUCCESS_MODAL_TYPE}
                />
                <KeyboardAvoidingView behavior={'padding'} style={styles.KeyboardAvoidingViewContainer}>
                  <CustomScrollView ref={scrollRef} bounces={false} showsVerticalScrollIndicator={false} style={styles.Container}>
                    <RaiseABugCategoryList activeCategory={activeCategory} onPressCategoryItem={onPressCategoryItem} />

                    {isPlayerListVisible && (
                      <RaiseABugPlayerList
                        playerDetails={filteredPlayerList}
                        selectedPlayers={selectedUsers}
                        setSelectedPlayers={setSelectedUsers}
                      />
                    )}

                    {activeCategory && (
                      <RaiseABugDescriptionInputBox description={description} onChangeText={onChangeText} characterCount={characterCount} />
                    )}

                    {isDescriptionFilled && (
                      <RaiseABugUpload
                        scrollToEnd={scrollToEnd}
                        mediaFiles={mediaFiles}
                        setMediaFiles={setMediaFiles}
                        isUploading={isUploading}
                        setIsUploading={setIsUploading}
                      />
                    )}
                  </CustomScrollView>
                </KeyboardAvoidingView>

                {activeCategory && (
                  <CustomView style={styles.SubmitContainer}>
                    <CustomPressable
                      disabled={!isSubmitButtonEnabled}
                      onPress={onPressSubmit}
                      style={[styles.SubmitButton, !isSubmitButtonEnabled && styles.SubmitButtonDisabled]}
                    >
                      <CustomFastText style={styles.SubmitText}>{'Submit'}</CustomFastText>
                    </CustomPressable>
                  </CustomView>
                )}
              </>
            )
            : (
              <BugReportedStatusView
                isReported={isBugSubmitSuccessful}
                isRedirectedFromGameTable={isRedirectedFromTable}
                actionButtonStyle={styles.SubmitButton}
                actionButtonTextStyle={styles.SubmitText}
                onActionButtonPress={onBackPress}
              />
            )
      }
      <RaiseABugUploadingModal isVisible={isLoading && !!mediaFiles.length} onCancelUpload={handleUploadCancel} />
      <BugUploadCancelChoice isVisible={isCancelBugUploadVisible} onYesPress={onUploadCancelConfirm} onNoPress={onUploadCancelRejected}/>
      <RaiseABugBackPromptModal isVisible={isBackPropmtModalVisible} onYesPress={onGoBackConfirm} onNoPress={onGoBackCancelled}/>
    </>
  )
})
