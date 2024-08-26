import { CustomFastText, CustomImage, Icon } from '@components'
import { useStores } from '@models'
import { BlurView } from '@react-native-community/blur'
import { colors } from '@theme'
import { Device, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { styles } from './chat-header.style.ts'

export const TIP_MESSAGES: string[] = [
  'Swipe right to reply to a message',
  'Long press on a message to copy',
  'Press @ to tag a player in message'
]

interface IChatOptionsList {
  title: string
  key: string
  selected: boolean
}

const chatOptionsList: IChatOptionsList[] = [
  { title: 'Mute spectator chat', key: 'muteSpectator', selected: false },
  { title: 'Hide chat bubbles', key: 'hideChatBubble', selected: false },
  { title: 'Mute all chat', key: 'muteAll', selected: false }
]

export interface IChatHeaderRef {
  setTipMessage: (tipMessage: string) => void
  show: () => void
}

interface IChatHeaderProps {
  ref: Ref<IChatHeaderRef>
  setIsMuteAll: (value: boolean) => void
}

const ChatHeaderComponent = observer(forwardRef((props: IChatHeaderProps, ref: Ref<IChatHeaderRef>) => {
  const { setIsMuteAll } = props
  const store = useStores()
  const [tipMessage, setTipMessage] = useState<string>(TIP_MESSAGES[0])
  const contextMenuRef = useRef<ContextMenu>(null)

  const ContextMenuActionsFilters: Array<ContextMenuAction> = useMemo(() => {
    const data: Array<ContextMenuAction> = []
    chatOptionsList?.forEach((chatOption) => {
      const isSelected = store.PokerTables.pokerTableSettings.chatSettings[chatOption.key]
      data.push({ title: chatOption.title, selected: isSelected, icon: isSelected ? "check" : "transparent" })
    })
    return data
  }, [store.PokerTables.pokerTableSettings.chatSettings])

  const onContextMenuPress = useRef(({ nativeEvent }) => {
    if (nativeEvent?.index >= 0) {
      const selectionKey = chatOptionsList[nativeEvent.index].key
      store.PokerTables.setChatSettings(selectionKey)
      if (selectionKey === 'muteAll') {
        const muteAllValue = store.PokerTables.pokerTableSettings.chatSettings['muteAll']
        setIsMuteAll(muteAllValue)
      }
    }
  }).current

  const show = () => {}

  useImperativeHandle(ref, () => ({ setTipMessage, show }))

  return (
    <View style={[styles.HeaderStyle, !Device.isIOS && styles.HeaderStyleAndroid]}>
      {Device.isIOS ? <BlurView style={styles.BlurView} blurType={'extraDark'} blurAmount={5} /> : null}
      <View style={styles.TipContainer}>
        <CustomImage source={images.image_bulb} style={styles.TipImage} />
        <CustomFastText style={styles.TipTextStyle}>{tipMessage}</CustomFastText>
      </View>
      <ContextMenu
        ref={contextMenuRef}
        actions={ContextMenuActionsFilters}
        dropdownMenuMode={true}
        previewBackgroundColor={colors.palette.transparent}
        onPress={onContextMenuPress}>
        <Icon name={'table-drawer-table-settings'} style={styles.ChatActionIcon} size={22} color={colors.palette.white} />
      </ContextMenu>
    </View>
  )
}))

export const ChatHeader = memo(ChatHeaderComponent)
