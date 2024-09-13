import { getAvatarIcon } from '@assets'
import { ModalAnimation, ModalType, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { CustomFastText, CustomTouchableOpacity, IconAvatar, SwipeModal } from '@components'
import { colors } from '@theme'
import { FlatList } from '@utils'
import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'
import { getChatOptionItemLayout } from '../../poker-modal-chat.props'
import { CancelButton } from '../cancel-button/cancel-button'
import { styles } from './user-list-modal.style.ts'

export interface IUserListModalProps {
  onClickUserPress: (username: string) => void
}

export interface IUserListModalRef {
  show: () => void
  hide: () => void
  toggle: () => void
  setUserList: (users: Array<any>) => void
}

const UserListModalComponent = forwardRef((props: IUserListModalProps, ref: Ref<IUserListModalRef>) => {
  const { onClickUserPress } = props

  const actionSheetRef = useRef<SwipeModalRef>(null)

  const [isVisible, setIsVisible] = useState(false)
  const [userList, setUserList] = useState<Array<any>>([])

  const onModalHide = useRef(() => {
    setIsVisible(false)
  }).current

  const show = useCallback(() => {
    if (userList?.length <= 0) {
      // Don't do anything
    } else {
      Keyboard.dismiss()
      setIsVisible(true)
    }
  }, [userList])

  const hide = useRef(() => {
    actionSheetRef.current?.hide()
  }).current

  const toggle = useCallback(() => {
    if (isVisible) {
      hide()
    } else {
      show()
    }
  }, [isVisible, show, hide])

  const renderUsers = useCallback(
    ({ item, index }) => (
      <CustomTouchableOpacity
        activeOpacity={0.9}
        style={[
          styles.ChatPhrasesContainer,
          styles.UserListContainer,
          userList?.length === index + 1 && styles.ChatOptionsBottomRadius,
          index === 0 && styles.ChatOptionsTopRadius
        ]}
        onPress={() => {
          onClickUserPress(item.username)
          hide()
        }}
      >
        <IconAvatar
          icon={getAvatarIcon(item.avatarId)}
          avatarExternalImage={item?.avatarExternalImage}
          activeAvatar={item?.activeAvatar}
          style={styles.UserListAvatarStyle}
        />
        <CustomFastText style={[styles.ChatPhrasesText, styles.UserNameText]}>{item.username}</CustomFastText>
      </CustomTouchableOpacity>
    ),
    [userList]
  )

  useImperativeHandle(ref, () => ({ show, hide, toggle, setUserList }))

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
        data={userList}
        scrollEnabled={true}
        renderItem={renderUsers}
        contentContainerStyle={styles.ListContentContainer}
        getItemLayout={getChatOptionItemLayout}
        ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
        style={styles.ChatPhrasesFooter}
      />
      <CancelButton onPress={hide} />
    </SwipeModal>
  )
})

export const UserListModal = memo(UserListModalComponent)
