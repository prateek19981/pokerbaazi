import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Keyboard, Platform, StatusBar, View } from 'react-native'
import Clipboard from '@react-native-clipboard/clipboard'
import { BlurView } from '@react-native-community/blur'

import { CustomImage, CustomKeyboardAvoidingView, CustomText, CustomTouchableOpacity, GenericErrorLottie, Icon, SwipeModal } from '@components'
import { AndroidUtils, AppHaptics, AudioRecorderPlayer, delay, Device, FlatList, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'

import { ChatActionComponent, ChatActionComponentRef, ChatBlockedComponent, ChatItem, ChatModals, ChatModalsRef, ReplyOuterContainer, ReplyOuterContainerRef } from './components'
import { ChatModalType, InitialChatData, MESSAGE_TYPE, PokerModalChatProps } from './poker-modal-chat.props'
import { styles } from './poker-modal-chat.styles.ts'

const DeprecatedChat = () => (
  <GenericErrorLottie
    containerStyle={{}}
    detail={'Chat is only supported on Android Version 10 & above'}
    lottieSource={images['image_no_chats']}
    isLottie={false}
    isImage={true}
  />
)

const Loader = () => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

const TIP_MESSAGES = [
  'Swipe right to reply to a message',
  'Long press on a message to copy',
  'Press @ to tag a player in message'
]

const getTipMessages = () => {
  return TIP_MESSAGES[Math.floor(Math.random() * TIP_MESSAGES.length)]
}

const ChatHeader = ({ message, toggleOptionSheet }) => (
  <View style={[styles.HeaderStyle, !Device.isIOS && styles.HeaderStyleAndroid]}>
    {Device.isIOS ? <BlurView style={styles.BlurView} blurType={'extraDark'} blurAmount={5} /> : null}
    <View style={styles.TipContainer}>
      <CustomImage source={images.image_bulb} style={styles.TipImage} />
      <CustomText style={styles.TipTextStyle}>{message}</CustomText>
    </View>
    <Icon
      name={'table-drawer-table-settings'}
      onPress={toggleOptionSheet}
      style={styles.ChatActionIcon}
      size={22}
      color={colors.palette.white}
    />
  </View>
)

const MutedContainer = ({ onPress }) => {
  return (
    <CustomTouchableOpacity style={styles.MutedContainer} onPress={onPress}>
      <CustomText style={styles.MutedTextStyle}>All chats are currently muted. Click here to change this</CustomText>
    </CustomTouchableOpacity>
  )
}

export const PokerModalChat = memo(forwardRef((_: PokerModalChatProps, ref) => {

  const [isVisible, setIsVisible] = useState(false)
  const [tipMessage, setTipMessage] = useState(TIP_MESSAGES[0])
  const [data, setData] = useState(InitialChatData)

  const store = useStores()

  const gameModalRef = useRef(null)
  const replyOuterContainerRef = useRef<ReplyOuterContainerRef>(null)
  const chatActionComponentRef = useRef<ChatActionComponentRef>(null)
  const chatModalsRef = useRef<ChatModalsRef>(null)

  const [isMuteAll, setIsMuteAll] = useState(store.PokerTables?.isChatMuteAll)

  const refreshChatData = useRef(() => {
    const table = store.PokerTables.activeTable
    const gameState = table?.c?.gameState || {}
    const chatData = {
      loaded: true,
      chatMessages: gameState?.chatMessages || [],
      users: gameState?.userSeats?.filter((seat: { seatId: number }) => seat.seatId !== gameState.userSeatId) || [],
      isChatBlocked: gameState?.isChatBlocked
    }
    const replyData = replyOuterContainerRef.current?.getReplyBoxData()
    const inputData = chatActionComponentRef.current?.getInputText()
    setData({ ...chatData, replyData, inputText: inputData?.text || '', isInputFocused: inputData?.isInputFocused || false })
  }).current

  const toggleOptionSheet = useRef(() => {
    chatModalsRef.current?.toggle(ChatModalType.OPTIONS)
  }).current

  const toggleActionSheet = useRef(() => {
    chatModalsRef.current?.toggle(ChatModalType.PHRASES)
  }).current

  const toggleUserSheet = useRef(() => {
    chatModalsRef.current?.toggle(ChatModalType.USERS)
  }).current

  const closeAllSheets = useRef((dismissKeyboard = false) => {
    chatModalsRef.current?.hide()
    if (dismissKeyboard) {
      Keyboard.dismiss()
    }
  }).current

  const onClickChatPhrases = useRef(async (item: ObjectType) => {
    const replyInfo = chatActionComponentRef.current?.getReplyInfo()
    const data = {
      message: item,
      ...(replyInfo && {
        replyToMessageType: replyInfo.replyMessageType,
        replyToUsername: replyInfo.replyUsername,
        replyToMessage: replyInfo.replyMessage,
      }),
    }

    onSendPress(data).then()
    closeAllSheets(true)
    chatActionComponentRef.current?.setReplyInfo(null)
    trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_TEMPLATE_MESSAGE_SENT, store.AuthStore, { chatMessage: `${item}` })
  }).current

  const onReplyToMessage = useRef((username: string, message: string, msgType: string) => {
    const msg = Device.isIOS ? message : message?.length > 40 ? `${message?.slice(0, 40)}...` : message
    replyOuterContainerRef.current?.showReplyBox({ username, message: msg })
    chatActionComponentRef.current?.setReplyInfo({
      replyUsername: username,
      replyMessage: message,
      replyMessageType: msgType,
    })
    chatActionComponentRef.current?.focus()
  }).current

  const vibrate = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
  }).current

  const onLongPressOptionSelection = useRef((username: string, message: string, msgType: string, name: string) => {
    switch (name) {
      case "Reply":
        chatActionComponentRef.current?.setReplyInfo({
          replyUsername: username,
          replyMessage: message,
          replyMessageType: msgType,
        })
        onReplyToMessage(username, message, msgType)
        return
      case "Copy":
        Clipboard.setString(message)
        return
    }
  }).current

  const renderItem = useCallback(({ item }) => {
    const {
      avatarId,
      activeAvatar,
      avatarExternalImage,
      username: name,
      message,
      replyMessage,
      replyUsername,
      path,
      replyMessageType,
      voiceDuration,
      timestamp
    } = item

    const messageType = item.messageType
      ? item.messageType
      : path ? MESSAGE_TYPE.AUDIO : MESSAGE_TYPE.TEXT

    const isSelf = name === store.AuthStore?.userNickname || name === 'You'
    return (
      <ChatItem
        key={item.username + item.timestamp}
        avatarId={avatarId}
        activeAvatar={activeAvatar}
        avatarExternalImage={avatarExternalImage}
        username={name}
        message={message}
        messageType={messageType}
        isSelf={isSelf}
        replyMessage={replyMessage}
        replyUsername={replyUsername}
        onReplyToMessage={onReplyToMessage}
        onLongPressOptionSelection={onLongPressOptionSelection}
        path={path}
        replyMessageType={replyMessageType}
        voiceDuration={voiceDuration}
        timestamp={timestamp}
        isSwipeable={!data?.isChatBlocked}
        vibrate={vibrate}
      />
    )
  }, [])

  const ListEmptyComponent = useRef(() => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noChatHistoryAvailable`)}
      lottieSource={images['image_no_chats']}
      isLottie={false}
      isImage={true}
    />
  )).current

  const onModalHide = useRef(async () => {
    setIsVisible(false)
    setData(InitialChatData)
    Keyboard.dismiss()
    StatusBar.setHidden(true)
    await AudioRecorderPlayer.stopRecorder()
    await AudioRecorderPlayer.stopPlayer()
  }).current

  const onClickUserPress = useRef((username: string) => {
    chatActionComponentRef.current?.setInputText(`@${username} `, true)
  }).current

  const onMutedContainerPress = useRef(() => {
    chatModalsRef.current?.show(ChatModalType.OPTIONS)
  }).current

  const ChatContent = () => (
    <View style={styles.FlexOne}>
      {
        data?.chatMessages.length ? (
          <FlatList
            data={data.chatMessages || []}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${item.timestamp || String(Date.now()) + String(index)}`}
            inverted={true}
            contentContainerStyle={[styles.ChatContentContainer, !data?.chatMessages?.length && styles.FlexOne]}
            ListHeaderComponent={<ReplyOuterContainer ref={replyOuterContainerRef} initialData={data.replyData} />}
          />
        ) : (
          <ListEmptyComponent />
        )
      }

      {isMuteAll ? <MutedContainer onPress={onMutedContainerPress} /> : null}
      {data?.isChatBlocked ? (
        <ChatBlockedComponent />
      ) : (
        <View style={styles.ReplySection}>
          <ChatActionComponent
            ref={chatActionComponentRef}
            newGameEngine={store.PokerTables.activeTable?.newGameEngine}
            userListLength={data?.users?.length}
            toggleUserSheet={toggleUserSheet}
            toggleActionSheet={toggleActionSheet}
            closeAllSheets={closeAllSheets}
            onSendPress={onSendPress}
            initialInputText={data.inputText}
            initialInputFocused={data.isInputFocused}
          />
        </View>
      )}
    </View>
  )

  const onSendPress = useRef(async (msg: ObjectType) => {
    gameModalRef.current?.hide()
    await delay(200)
    const table = store.PokerTables.activeTable
    await table?.c?.sendChatMessage(msg)
  }).current

  const show = useCallback(() => {
    StatusBar.setHidden(false)
    setTipMessage(getTipMessages())
    setIsVisible(true)
  }, [data])

  const hide = useRef(() => {
    gameModalRef.current?.hide()
    StatusBar.setHidden(true)
  }).current

  const addMessage = useCallback(() => {
    if (isVisible) {
      // refreshChatData()
    }
  }, [isVisible])

  useImperativeHandle(ref, () => ({ show, hide, addMessage }))

  if (!isVisible) {
    return null
  }

  return (
    <>
      <SwipeModal
        isVisible={true}
        tag={'PokerModalChat'}
        enableSwipe={false}
        ref={gameModalRef}
        onBackdropPress={hide}
        showHeader={false}
        horizontal={true}
        slideDirection={'right'}
        animationOffset={-150}
        animationInDuration={250}
        animationOutDuration={250}
        modalStyle={styles.Modal}
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.MainContainer}
        renderContent={true}
        onModalHide={onModalHide}
        onModalShow={refreshChatData}
      >
        <View style={styles.FlexOne}>
          <CustomKeyboardAvoidingView
            style={styles.FlexOne}
            behavior={'height'}
            keyboardVerticalOffset={0}
            enabled={!(Device.isAndroid && [28, 29].includes(Number(Platform.Version)))}
          >
            {data?.loaded
              ? AndroidUtils.isDeprecatedAndroid() ? <DeprecatedChat /> : <ChatContent />
              : <Loader />
            }
          </CustomKeyboardAvoidingView>
        </View>
        {!AndroidUtils.isDeprecatedAndroid() && data?.loaded ? <ChatHeader message={tipMessage} toggleOptionSheet={toggleOptionSheet} /> : null}
      </SwipeModal>
      {!AndroidUtils.isDeprecatedAndroid() && data?.loaded ? <ChatModals ref={chatModalsRef} onClickUserPress={onClickUserPress} onClickChatPhrases={onClickChatPhrases} userList={data?.users} setIsMuteAll={setIsMuteAll} /> : null}
    </>
  )
}),
)
