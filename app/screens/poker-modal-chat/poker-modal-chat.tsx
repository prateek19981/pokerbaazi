import React, {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useCallback,
  useEffect, useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Keyboard, KeyboardAvoidingView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { styles } from './poker-modal-chat-style'
import { PokerModalChatProps } from './poker-modal-chat.props'
import { FlatList } from "react-native-gesture-handler"
import { CustomImage, IconAvatar, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import PaperPlane from './assets/send.svg'
import SendButton from './assets/send-button.svg'
import { Device, images } from '@utils'
import { Entypo } from '@expo/vector-icons'
const checkboxIcon = images['image_checkbox']

const chatPhrasesItems = ({ item, index }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={[styles.ChatPhrasesContainer,
        (index === 5) && styles.ChatOptionsBottomRadius,
        (index === 0) && styles.ChatOptionsTopRadius]}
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
      <TouchableOpacity
        activeOpacity={0.6}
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

const PokerModalChatComponent = memo(
  forwardRef((props: PokerModalChatProps, ref) => {
    const { onModalHide, onSendPress, chatHistory } = props
    const optionSheetRef = useRef(null)
    const actionSheetRef = useRef(null)
    const inputText = useRef('')
    const chatInputRef = useRef<TextInput>(null)
    const chatList = useRef<FlatList<any>>(null)
    const gameModalRef = useRef(null)
    const checkBoxRef = useRef([]).current
    const store = useStores()
    const username = store.AuthDetails?.userNickname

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

    const closeOptionSheet = () => {
      optionSheetRef.current.hide()
    }

    const onPressChatOption = (key, index) => {
      const value = !store.PokerTables.pokerTableSettings.chatSettings[key]
      store.PokerTables.setChatSettings(key)
      checkBoxRef[index].setNativeProps({ style: value ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
      // closeOptionSheet()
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
      { id: 1, label: 'Mute spectator chat', key: 'muteSpectator', },
      { id: 2, label: 'Hide chat bubbles', key: 'hideChatBubble', },
      { id: 3, label: 'Mute all chat', key: 'muteAll', },
    ]

    const chatOptions = ({ item, index }) => {
      return (
        <TouchableOpacity
          activeOpacity={0.6}
          style={[styles.ChatPhrasesContainer,
            index === 2 && styles.ChatOptionsBottomRadius,
            (index === 0) && styles.ChatOptionsTopRadius]}
          onPress={() => onPressChatOption(item.key, index)}
        >
          <Text style={[styles.ChatPhrasesText, { marginLeft: 0 }]}> {item.label} </Text>
          <CustomImage
            ref={ref => { checkBoxRef[index] = ref }}
            style={store.PokerTables.pokerTableSettings.chatSettings[item.key] ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
            source={checkboxIcon}
          />
        </TouchableOpacity>
      )
    }

    const renderItem = ({ item }) => {
      const isSelf = item.username === username

      return (
        <View style={[styles.FlatListItemContainer, isSelf && { flexDirection: 'row-reverse' }]}>
          <IconAvatar icon={getAvatarIcon(item.avatarId)} style={styles.AvatarStyle} />
          <View style={[styles.BalloonOpponent, isSelf && { backgroundColor: colors.palette.blue, borderBottomLeftRadius: 20, borderBottomRightRadius: 0 }]}>
            <Text style={{ color: colors.palette.greyCC }}>{item.username}</Text>
            <Text style={styles.ChatText}>{item.message}</Text>
          </View>
        </View>
      )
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
        contentContainerStyle={styles.MainContainer}
      >
        <FlatList
          ref={chatList}
          data={chatHistory || []}
          renderItem={renderItem}
          contentContainerStyle={styles.FlatListContainerStyle}
          // getItemLayout={getItemLayout}
          onContentSizeChange={chatScrollToEnd}
          onLayout={chatScrollToEnd}
          keyExtractor={(item, index) => item.username + index}
        />
        <KeyboardAvoidingView
          style={styles.ChatActionContainer}
          behavior={'padding'}
          keyboardVerticalOffset={25}
        >
          <View style={styles.InputContainer}>
            <TextInput
              ref={chatInputRef}
              placeholder={'Type your message'}
              placeholderTextColor={colors.palette.greyCC}
              style={styles.InputStyle}
              autoCorrect={false}
              onChangeText={onChangeText}
              underlineColorAndroid={null}
            />
            <SendButton
              onPress={submitText}
              height={28}
              width={28}
            />
          </View>
          <Icon
            onPress={openedActionSheet}
            style={styles.ChatActionIcon}
            name={'table-chat'}
            key={'table-chat'}
            size={Device.horizontalScale(24)}
            color={colors.palette.grey}
          />
          <Entypo
            onPress={openOptionSheet}
            style={styles.ChatActionIcon}
            name={'dots-three-horizontal'}
            size={Device.horizontalScale(24)}
            color={colors.palette.grey}
          />
        </KeyboardAvoidingView>
        {/* </Animated.View> */}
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

      </SwipeModal>
    )
  }),
)

export const PokerModalChat: Component = observer(() => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showChatDrawer.isVisible
  const { id } = table || { id: 0 }

  const onModalHide = useCallback(() => { store.PokerTables.setShowChatSidebar(false) }, [])

  useEffect(() => {
    if (chatModalRef.current)
      isVisible ? chatModalRef.current.show() : chatModalRef.current.hide()
  }, [isVisible])

  const onSendPress = useCallback(async msg => {
    if (msg !== '') {
      await table.c.sendChatMessage(msg)
    }
    Keyboard.dismiss()
  }, [table])

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onModalHide={onModalHide}
      chatHistory={table?.chatMessages || []}
      onSendPress={onSendPress}
    />
  )
})
