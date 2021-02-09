import * as React from 'react'
import { forwardRef, FunctionComponent as Component, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, } from 'react'
import {
  Keyboard,
  Text,
  TextInput,
  View,
  Animated,
  Easing,
  TouchableOpacity,
  KeyboardEvent,
} from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import { SwipeModal, IconAvatar } from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { Entypo } from '@expo/vector-icons'
import { styles } from './poker-modal-chat-style'
import { PokerModalChatProps } from './poker-modal-chat.props'
import { useStores } from '@models'
import SendButton from './assets/send-button.svg'
import PaperPlane from './assets/send.svg'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'

const chatOptions = ({ item, index }) => {
  return (
    <TouchableOpacity
      style={[styles.ChatPhrasesContainer, index === 2 && styles.ChatOptionsRadius]}
      onPress={item.onPress}
    >
      <Text style={[styles.ChatPhrasesText, { marginLeft: 0 }]}> {item.label} </Text>
    </TouchableOpacity>
  )
}

const chatPhrasesItems = ({ item, index }) => {
  return (
    <TouchableOpacity
      style={[styles.ChatPhrasesContainer, index === 5 && styles.ChatOptionsRadius]}
      onPress={item.onPress}
    >
      <Text style={[styles.ChatPhrasesText, styles.TextAlign]}> {item.label} </Text>
      <PaperPlane style={styles.SendChatLogo} height={16} width={16} />
    </TouchableOpacity>
  )
}

const CancelButton = (props) => {
  return (
    <View style={styles.ChatPhrasesFooterWrapper}>
      <TouchableOpacity onPress={props.onCancel} style={styles.ChatPhrasesFooterContainer}>
        <Text style={styles.ChatPhrasesFooterText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  )
}

const CHAT_OPTION_ITEM_HEIGHT = 50

const ITEM_HEIGHT = 64

export const PokerModalChatComponent = memo(
  forwardRef((props: PokerModalChatProps, ref) => {
    const { onModalHide, onSendPress, chatHistory } = props
    const optionSheetRef = useRef(null)
    const actionSheetRef = useRef(null)
    const inputText = useRef('')
    const chatInputRef = useRef(null)
    const chatList = useRef(null)
    const gameModalRef = useRef(null)

    const store = useStores()
    const auth = store.AuthDetails
    const userId = auth.userId
    const username = auth.userNickname

    const translateY = new Animated.Value(0)

    const closeActionSheet = () => {
      actionSheetRef.current.hide()
      Keyboard.dismiss()
    }

    const openedActionSheet = () => {
      actionSheetRef.current.show()
      Keyboard.dismiss()
    }

    const chatPhrases = [
      { id: 1, label: 'Thanks Bro', onPress: index => { onSendPress('Thanks Bro'); closeActionSheet() } },
      { id: 2, label: 'I won. Wow!', onPress: index => { onSendPress('I won. Wow!'); closeActionSheet() } },
      { id: 3, label: 'I wanna go all-in', onPress: index => { onSendPress('I wanna go all-in'); closeActionSheet() } },
      { id: 4, label: 'Such a big fish', onPress: index => { onSendPress('Such a big fish'); closeActionSheet() } },
      { id: 5, label: 'Lucky you', onPress: index => { onSendPress('Lucky you'); closeActionSheet() } },
      { id: 6, label: 'Impossible Call !', onPress: index => { onSendPress('Impossible Call !'); closeActionSheet() } },
    ]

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
    const chatScrollToEnd = () => {
      chatList.current.scrollToEnd({ animated: true })
    }

    const submitText = () => {
      onSendPress(inputText.current)
      chatInputRef.current.clear()
      inputText.current = ''
    }

    const keyboardTranslate = useCallback((event: KeyboardEvent, isOpening: boolean) => {
      const config = { toValue: 0, duration: 0 }

      if (isOpening) {
        config.toValue = (Device.isIOS ? -1 : -1.1) * event.endCoordinates.height
        config.duration = 2 * event.duration
      } else {
        config.toValue = 0
        config.duration = event.duration
      }

      Animated.timing(translateY, {
        ...config,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start()
    }, [translateY])

    useEffect(() => {
      // FIXME: Implement below funtionality, with a better approach - Discuss

      if (Device.isIOS) {
        // For iOS
        Keyboard.addListener('keyboardWillShow', (event) => { keyboardTranslate(event, true) })
        Keyboard.addListener('keyboardWillHide', (event) => { keyboardTranslate(event, false) })
      } else {
        // For android
        Keyboard.addListener('keyboardDidShow', (event) => keyboardTranslate(event, true))
        Keyboard.addListener('keyboardDidHide', (event) => keyboardTranslate(event, false))
      }

      return () => {
        if (Device.isIOS) {
          // For iOS
          Keyboard.removeListener('keyboardWillShow', () => { })
          Keyboard.removeListener('keyboardWillHide', () => { })
        } else {
          // For android
          Keyboard.removeListener('keyboardDidShow', () => { })
          Keyboard.removeListener('keyboardDidHide', () => { })
        }
      }
    })

    const closeOptionSheet = () => {
      optionSheetRef.current.hide()
    }

    const openOptionSheet = () => {
      optionSheetRef.current.show()
      Keyboard.dismiss()
    }

    useImperativeHandle(ref, () => ({
      show: gameModalRef.current.show,
      hide: gameModalRef.current.hide,
    }))

    const onChangeText = (text) => {
      inputText.current = text
    }

    const getChatOptionItemLayout = (data, index) => {
      return { length: CHAT_OPTION_ITEM_HEIGHT, offset: CHAT_OPTION_ITEM_HEIGHT * index, index }
    }

    const getItemLayout = (data, index) => {
      return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
    }

    const chatOptionsList = [
      { id: 1, label: 'Mute spectator chat', onPress: closeOptionSheet, },
      { id: 2, label: 'Hide chat bubbles', onPress: closeOptionSheet, },
      { id: 3, label: 'Mute all chat', onPress: closeOptionSheet, },
    ]

    const renderItem = ({ item }) => {
      if (item.username !== username) {
        return (
          <View style={styles.FlatListItemContainer}>
            <IconAvatar icon={getAvatarIcon(item.avatarId)} style={styles.AvatarStyle} />
            <View style={styles.BalloonOpponent}>
              <Text style={{ color: colors.palette.greyCC }}>{item.username}</Text>
              <Text style={styles.ChatText}>{item.message}</Text>
              <View style={[styles.ArrowContainer, styles.ArrowLeftContainer]}>
                <View style={styles.ArrowLeft} />
              </View>
            </View>
          </View>
        )
      } else {
        return (
          <View style={[styles.FlatListItemContainer, styles.OpponentChatContainer]}>
            <View style={styles.BalloonSelf}>
              <Text style={{ color: colors.palette.grey3E3 }}>{item.username}</Text>
              <Text style={styles.ChatText}>{item.message}</Text>
              <View style={[styles.ArrowContainer, styles.ArrowLeftContainer]}>
                <View style={styles.ArrowLeft} />
              </View>
            </View>
            <IconAvatar icon={getAvatarIcon(item.avatarId)} style={styles.AvatarStyle} />
          </View>
        )
      }
    }

    return (
      <SwipeModal
        ref={gameModalRef}
        onBackdropPress={() => {
          onModalHide()
          closeActionSheet()
          closeOptionSheet()
        }}
        onModalHide={onModalHide}
        animationOffset={-200}
        slideDirection={'right'}
        showHeader={false}
        containerStyle={styles.ModalContainer}
      >
        <View style={styles.MainContainer}>
          <FlatList
            ref={chatList}
            style={styles.FlatList}
            data={chatHistory || []}
            renderItem={renderItem}
            getItemLayout={getItemLayout}
            onContentSizeChange={chatScrollToEnd}
            onLayout={chatScrollToEnd}
            keyExtractor={(item, index) => item.username + index}
          />
          <Animated.View style={[styles.BottomView, { transform: [{ translateY }] }]}>
            <View style={styles.ChatActionContainer}>
              <View style={styles.InputContainer}>
                <TextInput
                  ref={chatInputRef}
                  underlineColorAndroid={colors.palette.transparent}
                  placeholderTextColor={colors.palette.greyCC}
                  style={styles.InputStyle}
                  autoCorrect={false}
                  onChangeText={onChangeText}
                  placeholder="Type your message"
                />
                <SendButton onPress={() => submitText()} height={28} width={28} />
              </View>
              <Icon
                onPress={openedActionSheet}
                style={styles.ChatActionIcon}
                name="table-chat"
                key="table-chat"
                size={Device.horizontalScale(24)}
                color={colors.palette.grey}
              />
              <Entypo
                onPress={openOptionSheet}
                style={styles.ChatActionIcon}
                name="dots-three-horizontal"
                size={Device.horizontalScale(24)}
                color={colors.palette.grey}
              />
            </View>
          </Animated.View>
          <SwipeModal
            ref={actionSheetRef}
            animationOffset={-500}
            onBackdropPress={closeActionSheet}
            showHeader={false}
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
        </View>
      </SwipeModal>
    )
  }),
)
