import * as React from 'react'
import { forwardRef, FunctionComponent as Component, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, } from 'react'
import { Keyboard, Text, TextInput, View, FlatList, Animated, Easing, TouchableOpacity, } from 'react-native'
import { SwipeModal, IconAvatar } from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { Entypo } from '@expo/vector-icons'
import { styles } from './poker-table-chat-style'
import { PokerTableChatProps } from './poker-table-chat.props'
import { useStores } from '@models'
import SendButton from './assets/send-button.svg'
import PaperPlane from './assets/send.svg'

const chatOptions = ({ item, index }) => {
  return (
    <TouchableOpacity
      style={[styles.ChatPhrasesContainer, index === 2 && { borderBottomLeftRadius: 13, borderBottomRightRadius: 13 }]}
      onPress={item.onPress}
    >
      <Text style={[styles.ChatPhrasesText, { marginLeft: 0 }]}> {item.label} </Text>
    </TouchableOpacity>
  )
}

const chatPhrasesItems = ({ item, index }) => {
  return (
    <TouchableOpacity
      style={[styles.ChatPhrasesContainer, index === 5 && { borderBottomLeftRadius: 13, borderBottomRightRadius: 13 }]}
      onPress={item.onPress}
    >
      <Text style={styles.ChatPhrasesText}> {item.label} </Text>
      <PaperPlane style={styles.SendChatLogo} height={16} width={16} />
    </TouchableOpacity>
  )
}

const CancelButton = props => {
  return (
    <View style={styles.ChatPhrasesFooterWrapper}>
      <TouchableOpacity onPress={props.onCancel} style={styles.ChatPhrasesFooterContainer}>
        <Text style={styles.ChatPhrasesFooterText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  )
}

export const PokerTableChatModal = memo(
  forwardRef((props: PokerTableChatProps, ref) => {
    const { onBackdropPress, onModalHide, chatMessageDetails } = props

    const optionSheetRef = useRef(null)
    const actionSheetRef = useRef(null)
    const inputText = useRef('')
    const chatInputRef = useRef(null)
    const chatList = useRef(null)
    const gameModalRef = useRef(null)

    const store = useStores()
    const auth = store.AuthDetails
    const userId = auth.userId
    const table = store.PokerTables.getActiveTable()

    const translateY = new Animated.Value(0)

    const onTextSubmitted = text => {
      if (text !== '') table.sendChatMessage(text)
      Keyboard.dismiss()
    }

    const closeActionSheet = () => {
      actionSheetRef.current.hide()
    }

    const openedActionSheet = () => {
      actionSheetRef.current.show()
    }

    const chatPhrases = [
      { id: 1, label: 'Thanks Bro', onPress: index => { onTextSubmitted('Thanks Bro'); closeActionSheet() }, },
      { id: 2, label: 'I won. Wow!', onPress: index => { onTextSubmitted('I won. Wow!'); closeActionSheet() }, },
      { id: 3, label: 'I wanna go all-in', onPress: index => { onTextSubmitted('I wanna go all-in'); closeActionSheet() }, },
      { id: 4, label: 'Such a big fish', onPress: index => { onTextSubmitted('Such a big fish'); closeActionSheet() }, },
      { id: 5, label: 'Lucky you', onPress: index => { onTextSubmitted('Lucky you'); closeActionSheet() }, },
      { id: 6, label: 'Impossible Call !', onPress: index => { onTextSubmitted('Impossible Call !'); closeActionSheet() }, },
    ]

    const getAvatarIcon = avatarId => {
      if (avatarId) {
        return 'avatar-' + (avatarId % 8)
      } else return 'avatar-0'
    }

    const chatScrollToEnd = () => {
      chatList.current.scrollToEnd({ animated: true })
    }

    const submitText = () => {
      onTextSubmitted(inputText.current)
      chatInputRef.current.clear()
      inputText.current = ''
    }

    useEffect(() => {
      Keyboard.addListener('keyboardWillShow', event => {
        Animated.timing(translateY, {
          toValue: -1 * event.endCoordinates.height,
          duration: 2 * event.duration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start()
      })
      Keyboard.addListener('keyboardWillHide', event => {
        Animated.timing(translateY, {
          toValue: 0,
          duration: event.duration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start()
      })
      return () => {
        Keyboard.removeListener('keyboardWillShow', () => {})
        Keyboard.removeListener('keyboardWillHide', () => {})
      }
    })

    const closeOptionSheet = () => {
      optionSheetRef.current.hide()
    }

    const openOptionSheet = () => {
      optionSheetRef.current.show()
    }

    useImperativeHandle(ref, () => ({
      show: gameModalRef.current.show,
      hide: gameModalRef.current.hide,
    }))

    const onChangeText = text => {
      inputText.current = text
    }

    const chatOptionsList = [
      { id: 1, label: 'Mute spectator chat', onPress: closeOptionSheet, },
      { id: 2, label: 'Hide chat bubbles', onPress: closeOptionSheet, },
      { id: 3, label: 'Mute all chat', onPress: closeOptionSheet, },
    ]

    const renderItem = ({ item }) => {
      if (item.userId !== userId) {
        return (
          <View style={styles.FlatListItemContainer}>
            <IconAvatar icon={getAvatarIcon(item.avatarNumber)} style={styles.AvatarStyle} />
            <View style={[styles.BalloonSelf, { backgroundColor: colors.palette.gray39 }]}>
              <Text style={{ color: colors.palette.white20 }}>{item.userName}</Text>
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
            <View style={[styles.BalloonSelf, { backgroundColor: colors.palette.blue }]}>
              <Text style={styles.ChatText}>{item.message}</Text>
              <View style={[styles.ArrowContainer, styles.ArrowLeftContainer]}>
                <View style={styles.ArrowLeft} />
              </View>
            </View>
          </View>
        )
      }
    }

    return (
      <SwipeModal
        ref={gameModalRef}
        onBackdropPress={onBackdropPress}
        onModalHide={onModalHide}
        animationOffset={-200}
        slideDirection={'right'}
        showHeader={false}
        containerStyle={styles.ModalContainer}
      >
        {console.log('Chat Modal render')}
        <View style={styles.MainContainer}>
          <FlatList
            ref={chatList}
            style={styles.FlatList}
            data={chatMessageDetails}
            renderItem={renderItem}
            onContentSizeChange={chatScrollToEnd}
            onLayout={chatScrollToEnd}
            keyExtractor={(item, index) => item.userName + index}
            extraData={chatMessageDetails.length}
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
            containerStyle={styles.ActionSheetContainer}
          >
            <FlatList
              data={chatPhrases}
              keyExtractor={item => item.label}
              renderItem={chatPhrasesItems}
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
            containerStyle={styles.ActionSheetContainer}
          >
            <FlatList
              data={chatOptionsList}
              keyExtractor={item => item.label}
              renderItem={chatOptions}
              ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
              ListFooterComponent={() => <CancelButton onCancel={closeActionSheet} />}
              style={styles.ChatPhrasesFooter}
            />
          </SwipeModal>
        </View>
      </SwipeModal>
    )
  }),
)
