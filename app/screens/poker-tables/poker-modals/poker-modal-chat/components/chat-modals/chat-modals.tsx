import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'

import { useStores } from '@models'
import { FlatList, images } from '@utils'
import { CustomImage, CustomText, CustomTouchableOpacity, IconAvatar, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './chat-modals.style'
import { ChatModalsProps, ChatModalsRef } from './chat-modals.props'
import { ChatModalType, getChatOptionItemLayout } from '../../poker-modal-chat.props'
import { CancelButton } from '../cancel-button/cancel-button'
import { ModalAnimation, ModalType } from '@baazi-games/rn-components-swipe-modal'
import { getAvatarIcon } from '@assets'

const chatOptionsList = [
  { id: 1, label: 'Mute spectator chat', key: 'muteSpectator' },
  { id: 2, label: 'Hide chat bubbles', key: 'hideChatBubble' },
  { id: 3, label: 'Mute all chat', key: 'muteAll' },
]

export const ChatModals = memo(forwardRef((props: ChatModalsProps, ref: Ref<ChatModalsRef>) => {
  const { onClickChatPhrases, onClickUserPress, setIsMuteAll, userList } = props

  const store = useStores()
  const chatPhrasesFromConfig = store.AppStaticConfigStore.chatPhrases

  const actionSheetRef = useRef(null)
  const checkBoxRef = useRef([]).current

  const [isVisible, setIsVisible] = useState(false)
  const [chatModalType, setChatModalType] = useState<ChatModalType>(null)

  const data = useMemo(() => {
    let finalData = []
    if (!isVisible) {
      return []
    }
    switch (chatModalType) {
      case ChatModalType.PHRASES:
        finalData = chatPhrasesFromConfig
        break
      case ChatModalType.OPTIONS:
        finalData = chatOptionsList
        break
      case ChatModalType.USERS:
        finalData = userList
        break
    }
    return finalData
  }, [chatPhrasesFromConfig, isVisible, chatOptionsList, chatModalType, userList])

  const onModalHide = useRef(() => {
    setIsVisible(false)
  }).current

  const show = useCallback((modalType: ChatModalType) => {
    setChatModalType(modalType)
    if (modalType === ChatModalType.USERS && userList?.length <= 0) {
      // Don't do anything
    } else {
      Keyboard.dismiss()
      setIsVisible(true)
    }
  }, [userList])

  const hide = useCallback(() => {
    if (isVisible) {
      actionSheetRef.current?.hide()
    }
  }, [isVisible])

  const toggle = useCallback((modalType: ChatModalType) => {
    if (isVisible && modalType === chatModalType) {
      hide()
    } else {
      show(modalType)
    }
  }, [isVisible, chatModalType])

  const onPressChatOption = (key, index) => {
    const value = !store.PokerTables.pokerTableSettings.chatSettings[key]
    store.PokerTables.setChatSettings(key)
    checkBoxRef[index]?.setNativeProps({ style: value ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    if (key === 'muteAll') {
      setIsMuteAll(value)
    }
  }

  const renderPhrases = ({ item, index }) => {
    return (
      <CustomTouchableOpacity
        activeOpacity={0.9}
        style={[
          styles.ChatPhrasesContainer,
          index === chatPhrasesFromConfig.length - 1 && styles.ChatOptionsBottomRadius,
          index === 0 && styles.ChatOptionsTopRadius
        ]}
        onPress={() => onClickChatPhrases(item)}
      >
        <CustomText style={[styles.ChatPhrasesText, styles.ChatPhrasesTextWidth, styles.TextAlign]}>{item}</CustomText>
        <CustomImage contentFit={'contain'} source={images['image_send']} style={styles.SendChatLogo} />
      </CustomTouchableOpacity>
    )
  }

  const renderOptions = ({ item, index }) => {
    const isActive = store.PokerTables.pokerTableSettings.chatSettings[item.key]
    return (
      <CustomTouchableOpacity
        activeOpacity={0.9}
        style={[
          styles.ChatPhrasesContainer,
          index === 2 && styles.ChatOptionsBottomRadius,
          index === 0 && styles.ChatOptionsTopRadius,
        ]}
        onPress={() => onPressChatOption(item.key, index)}
      >
        <CustomText style={[styles.ChatPhrasesText, styles.ChatOptionText]}> {item.label} </CustomText>
        <CustomImage
          ref={ref => { checkBoxRef[index] = ref }}
          style={isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
          source={images['image_checkbox']}
        />
      </CustomTouchableOpacity>
    )
  }

  const renderUsers = useRef(({ item, index }) => (
    <CustomTouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.ChatPhrasesContainer,
        styles.UserListContainer,
        userList?.length === index + 1 && styles.ChatOptionsBottomRadius,
        index === 0 && styles.ChatOptionsTopRadius,
      ]}
      onPress={() => {
        onClickUserPress(item.username)
        hide()
      }}
    >
      <IconAvatar icon={getAvatarIcon(item.avatarId, store)} avatarExternalImage={item?.avatarExternalImage} activeAvatar={item?.activeAvatar} style={styles.UserListAvatarStyle} />
      <CustomText style={[styles.ChatPhrasesText, styles.UserNameText]}>{item.username}</CustomText>
    </CustomTouchableOpacity>
  )).current

  const renderItem = useMemo(() => {
    switch (chatModalType) {
      case ChatModalType.OPTIONS:
        return renderOptions
      case ChatModalType.USERS:
        return renderUsers
      case ChatModalType.PHRASES:
        return renderPhrases
      default:
        return renderPhrases
    }
  }, [chatPhrasesFromConfig, isVisible, chatOptionsList, chatModalType, userList])

  useImperativeHandle(ref, () => ({ show, hide, toggle }))

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      tag={'PokerModalChatActionSheet'}
      ref={actionSheetRef}
      isVisible={true}
      animationOffset={-500}
      onBackdropPress={hide}
      showHeader={false}
      modalStyle={styles.ModalSheetStyle}
      backdropColor={colors.palette.transparent}
      containerStyle={styles.CloseOptionModal}
      onModalHide={onModalHide}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SPRING}
      springConfig={{ mass: 0.42 }}
    >
      <FlatList
        data={data}
        scrollEnabled={true}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainer}
        getItemLayout={getChatOptionItemLayout}
        ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
        style={styles.ChatPhrasesFooter}
      />
      <CancelButton onPress={hide} />
    </SwipeModal>
  )
}))
