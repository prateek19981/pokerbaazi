import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { useStores } from '@models'
import { styles } from './poker-modal-chat-style'
import { PokerModalChatComponentProps, PokerModalChatProps } from './poker-modal-chat.props'
import { CustomImage, GenericErrorLottie, IconAvatar, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { Device, FlatList, images } from '@utils'
import { translate } from '../../i18n'
import { PokerTableChatHistoryItemModel } from '../poker-table-main/poker-table-main-state.props'
import { Sentry } from '@services'
import { LongPressGestureHandler, PanGestureHandler, State } from 'react-native-gesture-handler'
import { useGameState } from '../poker-table-main/poker-table-main-state'

const chatOptions = ({ item, index }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={[styles.ChatPhrasesContainer,
        index === 2 && styles.ChatOptionsBottomRadius,
        (index === 0) && styles.ChatOptionsTopRadius]}
      onPress={item.onPress}
    >
      <Text style={[styles.ChatPhrasesText, { marginLeft: 0 }]}> {item.label} </Text>
    </TouchableOpacity>
  )
}

const CancelButton = (props) => {
  return (
    <View style={styles.ChatPhrasesFooterWrapper}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={props.onCancel}
        style={styles.ChatPhrasesFooterContainer}
      >
        <Text style={styles.ChatPhrasesFooterText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  )
}

const CHAT_OPTION_ITEM_HEIGHT = 50

const ITEM_HEIGHT = 64

const chatPhrases = [
  { id: 1, label: 'Thanks Bro' },
  { id: 2, label: 'I won. Wow!' },
  { id: 3, label: 'I wanna go all-in' },
  { id: 4, label: 'Such a big fish' },
  { id: 5, label: 'Lucky you' },
  { id: 6, label: 'Impossible Call !' }
]

interface ChatItemProps {
  avatarId: number,
  username: string,
  message: string,
  isSelf: boolean
}

const getAvatarIcon = avatarId => {
  avatarId = parseInt(avatarId)
  if (avatarId) {
    if (avatarId > 0 && avatarId <= 25) {
      return 'avatar-' + avatarId
    } else {
      return 'avatar-1'
    }
  } else {
    return 'avatar-1'
  }
}

const ChatItem = memo((props: ChatItemProps) => {
  const { avatarId, username, message, isSelf } = props
  const translateX = useRef(new Animated.Value(0)).current

  const onGestureEvent = useRef(({ nativeEvent }) => {
    if (nativeEvent.translationX > 0) {
      Animated.spring(translateX, {
        toValue: 30,
        useNativeDriver: false,
      }).start()
    }
  }).current

  const onHandlerStateChange = useRef(({ nativeEvent }) => {
    if (nativeEvent.state === State.END) {
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: false
      }).start()
    }
  }).current
  return (
    <PanGestureHandler onGestureEvent={onGestureEvent} onHandlerStateChange={onHandlerStateChange}>
      <LongPressGestureHandler onHandlerStateChange={({ nativeEvent }) => {
        if (nativeEvent.state === State.ACTIVE) {
          Alert.alert("I'm being pressed for so long")
        }
      }}
      minDurationMs={800}>
        <Animated.View style={[styles.FlatListItemContainer, isSelf && { flexDirection: 'row-reverse' }, { transform: [{ translateX }] }]}>
          <IconAvatar icon={getAvatarIcon(avatarId)} style={styles.AvatarStyle} />
          <View style={[styles.BalloonOpponent, isSelf && { backgroundColor: colors.palette.blue, borderBottomLeftRadius: 20, borderBottomRightRadius: 0 }]}>
            <Text style={{ color: colors.palette.greyCC }}>{username}</Text>
            <Text style={styles.ChatText}>{message}</Text>
          </View>
        </Animated.View>
      </LongPressGestureHandler>
    </PanGestureHandler>

  )
})

const PokerModalChatComponent = memo(
  forwardRef((props: PokerModalChatComponentProps, ref) => {
    const { onHide, onSendPress, chatHistory, users, renderContent } = props

    const optionSheetRef = useRef(null)
    const actionSheetRef = useRef(null)
    const userSheetRef = useRef(null)
    const inputText = useRef('')
    const chatInputRef = useRef<TextInput>(null)
    const chatList = useRef<FlatList<any>>(null)
    const gameModalRef = useRef(null)
    const checkBoxRef = useRef([]).current
    const actionModalRef = useRef(false)
    const optionModalRef = useRef(false)
    const usersModalRef = useRef(false)

    const store = useStores()
    const username = store.AuthDetails?.userNickname

    const closeActionSheet = () => {
      actionModalRef.current = false
      if (!actionSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: closeActionSheet, ref: actionSheetRef, refValue: ${actionSheetRef}`)
      }
      actionSheetRef.current && actionSheetRef.current.hide()
    }

    const openedActionSheet = () => {
      actionModalRef.current = true
      if (!actionSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: openedActionSheet, ref: actionSheetRef, refValue: ${actionSheetRef}`)
      }
      actionSheetRef.current && actionSheetRef.current.show()
      Keyboard.dismiss()
    }

    const closeOptionSheet = () => {
      optionModalRef.current = false
      if (!optionSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: closeOptionSheet, ref: optionSheetRef, refValue: ${optionSheetRef}`)
      }
      optionSheetRef.current && optionSheetRef.current.hide()
    }

    const onPressChatOption = (key, index) => {
      const value = !store.PokerTables.pokerTableSettings.chatSettings[key]
      store.PokerTables.setChatSettings(key)
      checkBoxRef[index].setNativeProps({ style: value ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    }

    const openOptionSheet = () => {
      optionModalRef.current = true
      if (!optionSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: openOptionSheet, ref: optionSheetRef, refValue: ${optionSheetRef}`)
      }
      optionSheetRef.current && optionSheetRef.current.show()
      Keyboard.dismiss()
    }

    const openUserSheet = () => {
      usersModalRef.current = true
      if (!userSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: openUserSheet, ref: userSheetRef, refValue: ${userSheetRef}`)
      }
      userSheetRef.current && userSheetRef.current.show()

    }

    const closeUserSheet = () => {
      usersModalRef.current = false
      if (!userSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: closeUserSheet, ref: userSheetRef, refValue: ${userSheetRef}`)
      }
      userSheetRef.current && userSheetRef.current.hide()
    }

    // TODO : Refactor function related to action, options and users list

    const toggleOptionSheet = () => {
      if (actionModalRef.current) {
        closeActionSheet()
      }

      if (usersModalRef.current) {
        closeUserSheet()
      }

      if (optionModalRef.current) {
        closeOptionSheet()
      } else {
        openOptionSheet()
      }
    }

    const toggleActionSheet = () => {
      if (optionModalRef.current) {
        closeOptionSheet()
      }

      if (usersModalRef.current) {
        closeUserSheet()
      }

      if (actionModalRef.current) {
        closeActionSheet()
      } else {
        openedActionSheet()
      }
    }

    const toggleUserSheet = () => {
      if (optionModalRef.current) {
        closeOptionSheet()
      }

      if (actionModalRef.current) {
        closeActionSheet()
      }

      if (usersModalRef.current) {
        closeUserSheet()
      } else {
        openUserSheet()
      }
    }

    const submitText = async () => {
      await onSendPress(inputText.current)
      Keyboard.dismiss()
      chatInputRef.current.setNativeProps({ text: '' })
      inputText.current = ''
    }

    const hide = useRef(() => {
      if (!gameModalRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: hide, ref: gameModalRef, refValue: ${gameModalRef}`)
      }
      gameModalRef.current && gameModalRef.current.hide()
      StatusBar.setHidden(true)
    }).current

    const show = useRef(() => {
      StatusBar.setHidden(false)
      if (!gameModalRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: show, ref: gameModalRef, refValue: ${gameModalRef}`)
      }
      gameModalRef.current && gameModalRef.current.show()
    }).current

    const chatPhrasesItems = ({ item, index }) => {
      return (
        <TouchableOpacity
          activeOpacity={1}
          style={[styles.ChatPhrasesContainer,
            (index === 5) && styles.ChatOptionsBottomRadius,
            (index === 0) && styles.ChatOptionsTopRadius]}
          onPress={ () => {
            onSendPress(item.label).then()
            closeActionSheet()
          }}
        >
          <Text style={[styles.ChatPhrasesText, styles.TextAlign]}> {item.label} </Text>
          <CustomImage resizeMode='contain' source={images['image_send']} style={styles.SendChatLogo} />
        </TouchableOpacity>
      )
    }

    const onChangeText = (text: string) => {
      inputText.current = text
    }

    const getChatOptionItemLayout = (data, index) => {
      return { length: CHAT_OPTION_ITEM_HEIGHT, offset: CHAT_OPTION_ITEM_HEIGHT * index, index }
    }

    const getItemLayout = (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    }

    const chatOptionsList = [
      { id: 1, label: 'Mute spectator chat', key: 'muteSpectator', },
      { id: 2, label: 'Hide chat bubbles', key: 'hideChatBubble', },
      { id: 3, label: 'Mute all chat', key: 'muteAll', },
    ]

    const chatOptions = ({ item, index }) => {
      return (
        <TouchableOpacity
          activeOpacity={1}
          style={[styles.ChatPhrasesContainer,
            index === 2 && styles.ChatOptionsBottomRadius,
            (index === 0) && styles.ChatOptionsTopRadius]}
          onPress={() => onPressChatOption(item.key, index)}
        >
          <Text style={[styles.ChatPhrasesText, styles.ChatOptionText]}> {item.label} </Text>
          <CustomImage
            ref={ref => { checkBoxRef[index] = ref }}
            style={store.PokerTables.pokerTableSettings.chatSettings[item.key] ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
            source={images['image_checkbox']}
          />
        </TouchableOpacity>
      )
    }

    const renderUsers = ({ item, index }) => (
      <TouchableOpacity
        activeOpacity={1}
        style={[
          styles.ChatPhrasesContainer,
          styles.UserListContainer,
          users.length === index + 1 && styles.ChatOptionsBottomRadius,
          index === 0 && styles.ChatOptionsTopRadius,
        ]}
        onPress={() => {
          if (chatInputRef.current) {
            chatInputRef.current.setNativeProps({ text: `${inputText.current}@${item.username} ` })
            chatInputRef.current.focus()
          }
          onChangeText(`${inputText.current}@${item.username} `)
          closeUserSheet()
        }}
      >
        <IconAvatar icon={getAvatarIcon(item.avatarId)} style={styles.UserListAvatarStyle} />
        <Text style={[styles.ChatPhrasesText, styles.UserNameText]}>{item.username}</Text>
      </TouchableOpacity>
    )

    const renderItem = useRef(({ item }) => {
      const { avatarId, username: name, message } = item
      const isSelf = name === username
      return <ChatItem avatarId={avatarId} username={name} message={message} isSelf={isSelf}/>
    }).current

    const listEmptyComponent = useRef(() => (
      <GenericErrorLottie
        containerStyle={styles.InvertedEmptyListComponent}
        detail={translate(`emptyStateMessages.noChatHistoryAvailable`)}
        lottieSource={images['image_no_chats']}
        isLottie={false}
        isImage={true}
      />
    )).current

    const closeSheet = () => {
      closeActionSheet()
      closeOptionSheet()
    }

    const onModalHide = useRef(() => {
      hide()
      closeActionSheet()
      closeOptionSheet()
      closeUserSheet()
      onHide()
    }).current

    const chatContent = () => (
      <View style={{ flex: 1 }}>
        <FlatList
          ref={chatList}
          data={chatHistory || []}
          renderItem={renderItem}
          keyExtractor={(item, index) => item.username + index}
          inverted={true}
          ListEmptyComponent={listEmptyComponent}
          contentContainerStyle={!chatHistory?.length && { flex: 1 }}
        />
        <View style={styles.ChatActionContainer} onStartShouldSetResponder={() => true} onResponderGrant={closeSheet}>
          <View style={styles.InputContainer}>
            <TouchableOpacity activeOpacity={0.5} onPress={toggleUserSheet}>
              <Text style={styles.TagText}>@</Text>
            </TouchableOpacity>
            <TextInput
              ref={chatInputRef}
              onFocus={closeSheet}
              placeholder={'Type your message'}
              placeholderTextColor={colors.palette.greyCC}
              style={styles.InputStyle}
              autoCorrect={false}
              onChangeText={onChangeText}
              underlineColorAndroid={null}
            />
            <TouchableOpacity activeOpacity={0.5} onPress={submitText}>
              <CustomImage source={images['image_send_button']} style={styles.SendButton} resizeMode='contain'/>
            </TouchableOpacity>
          </View>
          <Icon
            onPress={toggleActionSheet}
            style={styles.ChatActionIcon}
            name={'table-chat'}
            key={'table-chat'}
            size={Device.horizontalScale(24)}
            color={colors.palette.grey}
          />
          <Icon
            name={'table-chat-more'}
            onPress={toggleOptionSheet}
            style={styles.ChatActionIcon}
            size={Device.horizontalScale(24)}
            color={colors.palette.grey}
          />
        </View>
        <SwipeModal
          ref={actionSheetRef}
          animationOffset={-500}
          onBackdropPress={closeActionSheet}
          showHeader={false}
          modalStyle={styles.ModalSheetStyle}
          backdropColor={colors.palette.transparent}
          containerStyle={styles.CloseOptionModal}
        >
          <FlatList
            data={chatPhrases}
            scrollEnabled={false}
            keyExtractor={item => item.label}
            renderItem={chatPhrasesItems}
            getItemLayout={getChatOptionItemLayout}
            ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
            ListFooterComponent={() => <CancelButton onCancel={closeActionSheet} />}
            style={styles.ChatPhrasesFooter}
          />
        </SwipeModal>
        <SwipeModal
          ref={optionSheetRef}
          animationOffset={-500}
          onBackdropPress={closeOptionSheet}
          backdropColor={colors.palette.transparent}
          showHeader={false}
          modalStyle={styles.ModalSheetStyle}
          containerStyle={styles.CloseOptionModal}
        >
          <FlatList
            data={chatOptionsList}
            scrollEnabled={false}
            keyExtractor={item => item.label}
            renderItem={chatOptions}
            getItemLayout={getChatOptionItemLayout}
            ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
            ListFooterComponent={() => <CancelButton onCancel={closeOptionSheet} />}
            style={styles.ChatPhrasesFooter}
          />
        </SwipeModal>
        <SwipeModal
          ref={userSheetRef}
          animationOffset={-500}
          onBackdropPress={closeUserSheet}
          backdropColor={colors.palette.transparent}
          showHeader={false}
          modalStyle={styles.ModalSheetStyle}
          containerStyle={styles.CloseOptionModal}
        >
          <FlatList
            data={users}
            scrollEnabled={false}
            keyExtractor={item => item.label}
            renderItem={renderUsers}
            getItemLayout={getChatOptionItemLayout}
            ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
            ListFooterComponent={() => <CancelButton onCancel={closeUserSheet} />}
            style={styles.ChatPhrasesFooter}
          />
        </SwipeModal>
      </View>
    )

    useEffect(() => {
      inputText.current && chatInputRef.current && chatInputRef.current.setNativeProps({ text: inputText.current })
    }, [chatInputRef.current])

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerModalChat'}
        ref={gameModalRef}
        onBackdropPress={hide}
        onModalHide={onModalHide}
        animationOffset={-200}
        slideDirection={'right'}
        showHeader={false}
        lazy={true}
        modalStyle={styles.Modal}
        renderContent={renderContent}
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.MainContainer}
      >
        <View style={{ flex: 1 }}>
          <KeyboardAvoidingView style={{ flex: 1 }} enabled={true} behavior={'height'} keyboardVerticalOffset={15}>
            {chatContent()}
          </KeyboardAvoidingView>

        </View>
      </SwipeModal>
    )
  }),
)

export const PokerModalChat = forwardRef((props: PokerModalChatProps, ref) => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const [data, setData] = useState<{ loaded: boolean, chatMessages: PokerTableChatHistoryItemModel[], users: []}>({ loaded: false, chatMessages: [], users: [] })

  const addMessage = useRef(gameState => {
    setData({ loaded: true, chatMessages: gameState?.state?.chatMessages || [], users: gameState?.state?.userSeats || [] })
  }).current

  const show = (gameState) => {
    if (!chatModalRef?.current) {
      Sentry.log(`Screen: poker-modal-chat, method: parent show, ref: chatModalRef, refValue: ${chatModalRef}`)
    }
    chatModalRef.current && chatModalRef.current.show()
    addMessage(gameState)
  }

  const hide = () => {
    if (!chatModalRef?.current) {
      Sentry.log(`Screen: poker-modal-chat, method: parent hide, ref: chatModalRef, refValue: ${chatModalRef}`)
    }
    chatModalRef.current && chatModalRef.current.hide()
  }

  const onSendPress = useRef(async (msg) => {
    if (msg !== '') {
      const table = store.PokerTables.activeTable
      await table.c.sendChatMessage(msg)
      hide()
    }
  }).current

  const onHide = () => {
    setData({ loaded: false, chatMessages: [], users: [] })
  }

  useImperativeHandle(ref, () => ({ show, hide, addMessage }))

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onHide={onHide}
      chatHistory={data.chatMessages}
      users={data.users}
      onSendPress={onSendPress}
      renderContent={data.loaded}
    />
  )
})
