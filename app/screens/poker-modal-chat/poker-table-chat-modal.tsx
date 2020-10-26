import * as React from 'react'
import {
  createRef,
  forwardRef,
  FunctionComponent as Component,
  memo,
  useCallback,
  useEffect, useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { storiesOf } from '@storybook/react-native'
import { SwipeModalReanimated, SwipeModal, IconAvatar } from '@components'
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
  FlatList,
  KeyboardAvoidingView,
} from 'react-native'
import { Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import { Button } from 'react-native-elements'
import { Entypo } from '@expo/vector-icons'
import ActionSheet from './components/action-sheet'
import Modal from 'react-native-modal'
import SendButton from './assets/send-button.svg'
import Animated, { Easing, timing } from 'react-native-reanimated'
import { styles } from './poker-table-chat-style'
import { PokerTableChatProps } from './poker-table-chat.props'
import { useStores } from '@models'

declare const module

const optionItems = [
  {
    id: 1,
    label: 'Mute spectator chat',
    onPress: () => {
    }
  },
  {
    id: 2,
    label: 'Hide chat bubbles',
    onPress: () => {
    }
  },
  {
    id: 3,
    label: 'Mute all chat',
    onPress: () => {
    }
  }

]

const translateY = new Animated.Value(0)

export const PokerTableChatModal = memo(forwardRef((props: PokerTableChatProps, ref) => {

  const { isVisible, onBackdropPress, onModalHide, onTextSubmitted, chatMessageDetails } = props
  const [actionSheet, setActionSheet] = useState(false)
  const [optionSheet, setOptionSheet] = useState(false)
  const [inputText, setInputText] = useState("")
  const searchBox = useRef(null)
  const chatList = useRef(null)
  const store = useStores()
  const auth = store.AuthDetails
  const userId = auth.userId

  const gameModalRef = useRef(null)
  const closeActionSheet = () => setActionSheet(false)

  const actionItems = [
    {
      id: 1,
      label: 'Thanks Bro',
      onPress: (index) => {
        onTextSubmitted(actionItems[index].label)
        closeActionSheet()
      }
    },
    {
      id: 2,
      label: 'I won. Wow!',
      onPress: (index) => {
        onTextSubmitted(actionItems[index].label)
        closeActionSheet()
      }
    },
    {
      id: 3,
      label: 'I wanna go all-in',
      onPress: (index) => {
        onTextSubmitted(actionItems[index].label)
        closeActionSheet()
      }
    },
    {
      id: 4,
      label: 'Such a big fish',
      onPress: (index) => {
        onTextSubmitted(actionItems[index].label)
        closeActionSheet()
      }
    },
    {
      id: 5,
      label: 'Lucky you',
      onPress: (index) => {
        onTextSubmitted(actionItems[index].label)
        closeActionSheet()
      }
    },
    {
      id: 6,
      label: 'Impossible Call !',
      onPress: (index) => {
        onTextSubmitted(actionItems[index].label)
        closeActionSheet()
      }
    }
  ]

  const getAvatarIcon = avatarId => {
    if (avatarId) {
      return 'avatar-' + (avatarId % 8)
    } else return 'avatar-0'
  }

  const submitText = () => {
    searchBox.current.clear()
    setInputText("")
    onTextSubmitted(inputText)
  }

  useEffect(() => {

    Keyboard.addListener('keyboardWillShow', (event) => {
      timing(translateY, {
        toValue: -1 * event.endCoordinates.height,
        duration: event.duration,
        easing: Easing.inOut(Easing.ease),
      }).start()
    })
    Keyboard.addListener('keyboardWillHide', (event) => {
      timing(translateY, {
        toValue: 0,
        duration: event.duration,
        easing: Easing.inOut(Easing.ease),
      }).start()
    })
    return () => {
      Keyboard.removeListener('keyboardWillShow', () => {})
      Keyboard.removeListener('keyboardWillHide', () => {})
    }
  })
  const closeOptionSheet = () => setOptionSheet(false)

  useImperativeHandle(ref, () => ({
    show: gameModalRef.current.show,
    hide: gameModalRef.current.hide,
  }))

  const renderItem = ({ item }) => {
    if (item.userId !== userId) {
      return (

        <View style={{ flexDirection: 'row', margin: 20 }}>

          <IconAvatar icon={getAvatarIcon(item.avatarNumber)} style={styles.avatarStyle} />

          <View style={[styles.balloon, { backgroundColor: colors.palette.gray39 }]}>
            <Text style={{ color: colors.palette.white20 }}>{item.userName}</Text>
            <Text style={{ paddingTop: 5, color: colors.palette.white }}>{item.message}</Text>
            <View
              style={[
                styles.arrowContainer,
                styles.arrowLeftContainer,
              ]}
            >
              <View style={styles.arrowLeft} />
            </View>
          </View>
        </View>
      )
    } else {
      return (
        <View style={{ flexDirection: 'row', margin: 20, justifyContent: 'flex-end' }}>

          <View style={[styles.balloonSelf, { backgroundColor: colors.palette.blue }]}>
            <Text style={{ paddingTop: 5, color: colors.palette.white }}>{item.message}</Text>
            <View
              style={[
                styles.arrowContainer,
                styles.arrowLeftContainer,
              ]}
            >
              <View style={styles.arrowLeft} />
            </View>
          </View>
        </View>
      )
    }
  }
  // @ts-ignore
  // @ts-ignore

  return (
    <SwipeModal
      ref = {gameModalRef}
      onBackdropPress={onBackdropPress}
      onModalHide={onModalHide}
      animationOffset={-200}
      slideDirection={'right'}
      showHeader={false}
      containerStyle={styles.ModalContainer}
    >
      <View style = { styles.MainContainer }>
        <FlatList
          ref = {chatList}
          style={{ marginBottom: 100 }}
          data={chatMessageDetails}

          renderItem={renderItem}
          onContentSizeChange={() => chatList.current.scrollToEnd({ animated: true })}
          onLayout={() => chatList.current.scrollToEnd({ animated: true })}

          keyExtractor={(item, index) => item.userName + index}
          extraData={chatMessageDetails.length}
        />
        <Animated.View style={[styles.BottomView, { transform: [{ translateY }] }]} >
          <View style={styles.ChatActionContainer}>
            <View style={styles.InputContainer}>
              <TextInput
                ref = {searchBox}
                placeholderTextColor={colors.palette.greyCC}
                style={styles.InputStyle}
                autoCorrect={false}
                onChangeText={(text) => setInputText(text)}
                placeholder="Type your message"
              />
              <SendButton onPress={() => submitText() } height={28} width={28}/>
            </View>
            <Icon onPress={() => setActionSheet(true)} style={styles.ChatActionIcon} name="table-chat" key= "table-chat" size={Device.horizontalScale(24)} color={colors.palette.grey} />
            <Entypo onPress={() => setOptionSheet(true)} style={styles.ChatActionIcon} name="dots-three-horizontal" size={Device.horizontalScale(24)} color={colors.palette.grey} />
          </View>
        </Animated.View>
        <SwipeModal
          isVisible={actionSheet}
          animationOffset={-500}
          onBackdropPress={closeActionSheet}
          showHeader={false}
          backdropColor={colors.palette.transparent}
          containerStyle={styles.ActionSheetContainer}
        >
          <ActionSheet
            actionItems={actionItems}
            isOptions = {false}
            onCancel={closeActionSheet}
          />
        </SwipeModal>
        <SwipeModal
          isVisible={optionSheet}
          animationOffset={-500}
          onBackdropPress={closeOptionSheet}
          backdropColor={colors.palette.transparent}
          showHeader={false}
          containerStyle={styles.ActionSheetContainer}
        >
          <ActionSheet
            actionItems={optionItems}
            isOptions = {true}
            onCancel={closeOptionSheet}
          />
        </SwipeModal>
      </View>
    </SwipeModal>
  )
}))
