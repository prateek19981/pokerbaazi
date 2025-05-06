import {
  CustomFastText,
  CustomKeyboardAvoidingView,
  CustomTouchableOpacity,
  GenericErrorLottie,
  LoadProgressV2,
  SwipeModal,
  SwipeModalRef
} from '@components'
import { useStores } from '@models'
import Clipboard from '@react-native-clipboard/clipboard'
import { translate } from '@translate'
import {
  AndroidUtils,
  AppHaptics,
  AudioRecorderPlayer,
  delay,
  Device,
  FlatList,
  images,
  TRACK_EVENTS,
  trackCustomEventFirebase
} from '@utils'
import React, { FC, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, Platform, StatusBar, View } from 'react-native'

import {
  ChatActionComponent,
  ChatActionComponentRef,
  ChatBlockedComponent,
  ChatHeader,
  ChatItem,
  IChatHeaderRef,
  IUserListModalRef,
  ReplyOuterContainer,
  ReplyOuterContainerRef,
  TIP_MESSAGES,
  UserListModal
} from './components'
import { InitialChatData, MESSAGE_TYPE, PokerModalChatProps } from './poker-modal-chat.props'
import { styles } from './poker-modal-chat.styles'

export interface PokerModalChatRef {
  show: () => void
  hide: () => void
  addMessage: () => void
}

const DeprecatedChat: FC = () => (
  <GenericErrorLottie
    detail={'Chat is only supported on Android Version 10 & above'}
    lottieSource={images.image_no_chats}
    isLottie={false}
    isImage={true}
  />
)

const Loader: FC = () => (
  <View style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={true} showLoaderText={false} />
  </View>
)

const getTipMessages = (): string => TIP_MESSAGES[Math.floor(Math.random() * TIP_MESSAGES.length)]

interface IMutedContainer {
  onPress: () => void
  showChatPhrases: boolean
}
const MutedContainer: FC<IMutedContainer> = (props) => (
  <CustomTouchableOpacity
    style={[styles.MutedContainer, props.showChatPhrases && styles.MutedContainerChatPhrases]}
    onPress={props.onPress}
  >
    <View style={styles.MutedIconContainer}>
      <CustomFastText style={styles.MutedIconTextStyle}>!</CustomFastText>
    </View>
    <CustomFastText style={styles.MutedTextStyle}>
      All chats are currently muted. Manage this in settings on the top-right corner
    </CustomFastText>
  </CustomTouchableOpacity>
)

export const PokerModalChat = memo(
  forwardRef((_props: PokerModalChatProps, ref) => {
    const [isVisible, setIsVisible] = useState(false)
    const [data, setData] = useState(InitialChatData)

    const store = useStores()

    const chatModalRef = useRef<SwipeModalRef>(null)
    const replyOuterContainerRef = useRef<ReplyOuterContainerRef>(null)
    const chatActionComponentRef = useRef<ChatActionComponentRef>(null)
    const userListModalRef = useRef<IUserListModalRef>(null)
    const chatHeaderRef = useRef<IChatHeaderRef>(null)
    const { chatAudioEnabled } = store.AppStaticConfigStore?.tournamentConfig ?? {}
    const { isOFC, newGameEngine } = store.PokerTables?.activeTable ?? {}

    const showChatPhrases = !isOFC

    const [isMuteAll, setIsMuteAll] = useState<boolean>(store.PokerTables?.isChatMuteAll)

    useEffect(() => {
      if (data && data.loaded) {
        userListModalRef.current?.setUserList(data?.users || [])
      }
    }, [data])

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

    const toggleUserSheet = useRef(() => {
      userListModalRef.current?.toggle()
    }).current

    const closeAllSheets = useRef((dismissKeyboard = false) => {
      userListModalRef.current?.hide()
      if (dismissKeyboard) {
        Keyboard.dismiss()
      }
    }).current

    const onSendPress = useRef(async (msg: ObjectType) => {
      chatModalRef.current?.hide()
      await delay(200)
      const table = store.PokerTables.activeTable
      await table?.c?.sendChatMessage(msg)
    }).current

    const onClickChatPhrases = useRef((item: string) => {
      const replyInfo = chatActionComponentRef.current?.getReplyInfo()
      const sendData = {
        message: item,
        ...(replyInfo && {
          replyToMessageType: replyInfo.replyMessageType,
          replyToUsername: replyInfo.replyUsername,
          replyToMessage: replyInfo.replyMessage
        })
      }

      onSendPress(sendData).then()
      closeAllSheets(true)
      chatActionComponentRef.current?.setReplyInfo(null)
      trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_TEMPLATE_MESSAGE_SENT, store.AuthStore.userTypeInfo, { chatMessage: `${item}` })
    }).current

    const onReplyToMessage = useRef((username: string, message: string, msgType: string) => {
      const msg = Device.isIOS ? message : message?.length > 40 ? `${message?.slice(0, 40)}...` : message
      replyOuterContainerRef.current?.showReplyBox({ username, message: msg })
      chatActionComponentRef.current?.setReplyInfo({
        replyUsername: username,
        replyMessage: message,
        replyMessageType: msgType
      })
      chatActionComponentRef.current?.focus()
    }).current

    const vibrate = useRef(() => {
      store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    }).current

    const onLongPressOptionSelection = useRef((username: string, message: string, msgType: string, name: string) => {
      switch (name) {
        case 'Reply':
          chatActionComponentRef.current?.setReplyInfo({
            replyUsername: username,
            replyMessage: message,
            replyMessageType: msgType
          })
          onReplyToMessage(username, message, msgType)
          return
        case 'Copy':
          Clipboard.setString(message)
          return
      }
    }).current

    const renderItem = useCallback(
      ({ item }) => {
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

        const messageType = item.messageType ? item.messageType : path ? MESSAGE_TYPE.AUDIO : MESSAGE_TYPE.TEXT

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
      },
      [data?.isChatBlocked]
    )

    const ListEmptyComponent = useRef(() => (
      <GenericErrorLottie
        detail={translate('emptyStateMessages.noChatHistoryAvailable')}
        lottieSource={images.image_no_chats}
        isLottie={false}
        isImage={true}
      />
    )).current

    const onModalHide = useRef(async () => {
      setIsVisible(false)
      setData(InitialChatData)
      Keyboard.dismiss()
      // StatusBar.setHidden(true)
      await AudioRecorderPlayer.stopRecorder()
      await AudioRecorderPlayer.stopPlayer()
    }).current

    const onClickUserPress = useRef((username: string): void => {
      chatActionComponentRef.current?.setInputText(`@${username} `, true)
    }).current

    const onMutedContainerPress = useRef((): void => {
      chatHeaderRef.current?.show()
    }).current

    const ChatContent: FC = () => (
      <View style={styles.FlexOne}>
        {data?.chatMessages.length
          ? (
            <FlatList
              data={data.chatMessages || []}
              renderItem={renderItem}
              keyExtractor={(item, index) => `${item.timestamp || String(Date.now()) + String(index)}`}
              inverted={true}
              contentContainerStyle={[
                styles.ChatContentContainer,
                showChatPhrases && styles.ChatContentContainerChatPhrases,
                !data?.chatMessages?.length && styles.FlexOne
              ]}
              ListHeaderComponent={<ReplyOuterContainer ref={replyOuterContainerRef} initialData={data.replyData} />}
            />
          )
          : (
            <ListEmptyComponent />
          )}

        {isMuteAll ? <MutedContainer onPress={onMutedContainerPress} showChatPhrases={showChatPhrases} /> : null}
        {data?.isChatBlocked
          ? (
            <ChatBlockedComponent />
          )
          : (
            <View style={styles.ReplySection}>
              <ChatActionComponent
                ref={chatActionComponentRef}
                showChatPhrases={showChatPhrases}
                showAudioChat={chatAudioEnabled && !isOFC && !newGameEngine}
                onClickChatPhrases={onClickChatPhrases}
                userListLength={data?.users?.length}
                toggleUserSheet={toggleUserSheet}
                closeAllSheets={closeAllSheets}
                onSendPress={onSendPress}
                initialInputText={data.inputText}
                initialInputFocused={data.isInputFocused}
              />
            </View>
          )}
      </View>
    )

    const show = useCallback(() => {
      // StatusBar.setHidden(false)
      chatHeaderRef.current?.setTipMessage(getTipMessages())
      setIsVisible(true)
    }, [])

    const hide = useRef(() => {
      chatModalRef.current?.hide()
      // StatusBar.setHidden(true)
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
          ref={chatModalRef}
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
              {data?.loaded ? AndroidUtils.isDeprecatedAndroid() ? <DeprecatedChat /> : <ChatContent /> : <Loader />}
            </CustomKeyboardAvoidingView>
          </View>
          {!AndroidUtils.isDeprecatedAndroid() && data?.loaded ? <ChatHeader ref={chatHeaderRef} setIsMuteAll={setIsMuteAll} /> : null}
        </SwipeModal>
        {!AndroidUtils.isDeprecatedAndroid() && data?.loaded
          ? (
            <UserListModal ref={userListModalRef} onClickUserPress={onClickUserPress} />
          )
          : null}
      </>
    )
  })
)

PokerModalChat.displayName = 'PokerModalChat'
