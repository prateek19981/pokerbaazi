import React, { forwardRef, FunctionComponent as Component, memo, useCallback, useEffect, useImperativeHandle, useRef, useState, } from 'react'
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { styles } from './poker-modal-chat-style'
import { PokerModalChatProps } from './poker-modal-chat.props'
import { FlatList } from "react-native-gesture-handler"
import { CustomImage, GenericErrorLottie, IconAvatar, SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { Device, images } from '@utils'
import { Entypo } from '@expo/vector-icons'

import {
  PokerTableChatHistoryItemModel,
  PokerTableMiniTourneyModel,
} from '../poker-table-main/poker-table-main-state.props'
// import NoItemsLottie from '../../components/generic-error-lottie/assets/no-items-lottie.json'
import { translate } from '../../i18n'

const checkboxIcon = images['image_checkbox']
const paperPlane = images['image_paper_plane']
const sendButton = images['image_send_button']
const send = images['image_send']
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

const PokerModalChatComponent = memo(
  forwardRef((props: PokerModalChatProps, ref) => {
    const { onHide, onSendPress, chatHistory, renderContent } = props

    const optionSheetRef = useRef(null)
    const actionSheetRef = useRef(null)
    const inputText = useRef('')
    const chatInputRef = useRef<TextInput>(null)
    const chatList = useRef<FlatList<any>>(null)
    const gameModalRef = useRef(null)
    const checkBoxRef = useRef([]).current
    const mainContainerRef = useRef<View>(null)
    const actionModalRef = useRef(false)
    const optionModalRef = useRef(false)

    const store = useStores()
    const username = store.AuthDetails?.userNickname

    const closeActionSheet = () => {
      actionModalRef.current = false
      actionSheetRef.current.hide()
    }

    const openedActionSheet = () => {
      actionModalRef.current = true
      actionSheetRef.current.show()
      Keyboard.dismiss()
    }

    const closeOptionSheet = () => {
      optionModalRef.current = false
      optionSheetRef.current.hide()
    }

    const onPressChatOption = (key, index) => {
      const value = !store.PokerTables.pokerTableSettings.chatSettings[key]
      store.PokerTables.setChatSettings(key)
      checkBoxRef[index].setNativeProps({ style: value ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
      // closeOptionSheet()
    }

    const openOptionSheet = () => {
      optionModalRef.current = true
      optionSheetRef.current.show()
      Keyboard.dismiss()
    }

    const toggleOptionSheet = () => {
      if (actionModalRef.current) {
        closeActionSheet()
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

      if (actionModalRef.current) {
        closeActionSheet()
      } else {
        openedActionSheet()
      }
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

    const submitText = async () => {
      await onSendPress(inputText.current)
      Keyboard.dismiss()
      chatInputRef.current.clear()
      inputText.current = ''
    }

    const hide = useRef(() => {
      gameModalRef.current.hide()
    }).current

    const show = useRef(() => {
      gameModalRef.current.show()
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
          <CustomImage resizeMode='contain' source={send} style={styles.SendChatLogo} />
        </TouchableOpacity>
      )
    }

    useImperativeHandle(ref, () => ({ show, hide }))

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

    const closeSheet = () => {
      closeActionSheet()
      closeOptionSheet()
    }

    const onModalHide = useRef(() => {
      store.PokerTables.setShowChatSidebar(false)
      closeActionSheet()
      closeOptionSheet()
      onHide()
    }).current

    return (
      <SwipeModal
        tag={'PokerModalChat'}
        ref={gameModalRef}
        onBackdropPress={() => { store.PokerTables.setShowChatSidebar(false) }}
        onModalHide={onModalHide}
        animationOffset={-200}
        slideDirection={'right'}
        showHeader={false}
        lazy={true}
        renderContent={renderContent}
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.MainContainer}
      >
        <View ref={mainContainerRef} style={{ flex: 1 }}>
          <KeyboardAvoidingView style={{ flex: 1 }} behavior={'height'} keyboardVerticalOffset={15} >
            <FlatList
              ref={chatList}
              data={chatHistory || []}
              renderItem={renderItem}
              keyExtractor={(item, index) => item.username + index}
              inverted={true}
              ListEmptyComponent={
                <GenericErrorLottie
                  style={styles.InvertedEmptyListComponent}
                  detail={translate(`emptyStateMessages.noChatHistoryAvailable`)}
                  // lottieSource={NoItemsLottie}
                  isLottie={false}
                  isImage={false}
                />
              }
            />
            <View style={styles.ChatActionContainer} onStartShouldSetResponder={() => true} onResponderGrant={closeSheet}>
              <View style={styles.InputContainer}>
                <TextInput
                  onFocus={closeSheet}
                  ref={chatInputRef}
                  placeholder={'Type your message'}
                  placeholderTextColor={colors.palette.greyCC}
                  style={styles.InputStyle}
                  autoCorrect={false}
                  onChangeText={onChangeText}
                  underlineColorAndroid={null}
                />
                <TouchableOpacity activeOpacity={0.5} onPress={submitText}>
                  <CustomImage source={sendButton} style={styles.SendButton} resizeMode='contain'/>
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
              <Entypo
                onPress={toggleOptionSheet}
                style={styles.ChatActionIcon}
                name={'dots-three-horizontal'}
                size={Device.horizontalScale(24)}
                color={colors.palette.grey}
              />
            </View>
            {/* </Animated.View> */}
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
          </KeyboardAvoidingView>
        </View>
      </SwipeModal>
    )
  }),
)

export const PokerModalChat: Component = observer(() => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const isVisible = store.PokerTables.showChatDrawer.isVisible
  const [data, setData] = useState<{ loaded: boolean, chatMessages: PokerTableChatHistoryItemModel[]}>({ loaded: false, chatMessages: [] })

  const onSendPress = useRef(async (msg) => {
    if (msg !== '') {
      const table = store.PokerTables.activeTable
      await table.c.sendChatMessage(msg)
    }
  }).current

  const getData = useRef(() => {
    setData({ loaded: true, chatMessages: store.PokerTables.activeTable.chatMessages || [] })
  }).current

  const onHide = () => {
    Keyboard.dismiss()
    setData({ loaded: false, chatMessages: [] })
  }

  // Cannot prevent modal re render on swiping of table
  useEffect(() => {
    data.loaded && setData({ loaded: data.loaded, chatMessages: store.PokerTables.activeTable?.chatMessages || [] })
  }, [store.PokerTables.activeTable?.chatMessages])

  useEffect(() => {
    if (chatModalRef.current) {
      if (isVisible) {
        chatModalRef.current.show()
        getData()
      } else {
        chatModalRef.current.hide()
      }
    }
  }, [isVisible])

  // console.log('PokerModalChat Wrapper Render')

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onHide={onHide}
      chatHistory={data.chatMessages}
      onSendPress={onSendPress}
      renderContent={data.loaded}
    />
  )
})
