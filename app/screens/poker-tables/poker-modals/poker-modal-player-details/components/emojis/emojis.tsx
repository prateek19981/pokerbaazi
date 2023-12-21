import { FlatList } from '@utils'
import React, { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { UserInfoEmojiPreset } from '../../../poker-modal-user-info/poker-modal-user-info.presets'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { NO_OF_EMOJIS_PER_ROW, styles } from './emojis.styles'
import { POPUP_WIDTH } from '../../../constants'
import { View } from 'react-native'
import { colors } from '@theme'

interface EmojisProps {
  onEmojiPress: any
}

export interface EmojisRef {
  setVisible: (value: boolean) => void,
}

const EmojiListEmptyComponent = () => {
  return (
    <View style={styles.EmojiListEmptyTextContainer}>
      <CustomText style={styles.ComingSoon}>New Emoji's Coming Soon</CustomText>
    </View>
  )
}

export const Emojis = observer(forwardRef((props: EmojisProps, ref: ForwardedRef <EmojisRef>) => {

  const { onEmojiPress } = props
  const emojiContainerRef = useRef<View>(null)

  const store = useStores()

  const emojisUsed = store.PokerTables.emojiUsed
  const emojiConfig = store.AppStaticConfigStore.emojiConfig

  const defaultEmojiSectionId = Object.keys(emojiConfig?.sections)?.filter(sectionKey => emojiConfig?.sections[sectionKey].enabled)[0] || store.PokerTables.selectedEmojiSectionId
  const [selectedSectionId, setSelectedSectionId] = useState(defaultEmojiSectionId)

  const emojis = UserInfoEmojiPreset.emojis
    .filter(emoji => emojiConfig.sections[selectedSectionId]?.emojis?.includes(emoji.id))
    .sort((emoji1, emoji2) => {
      return emojisUsed[`emojiId-${emoji2.id}`] - emojisUsed[`emojiId-${emoji1.id}`]
    })

  const emptyEmojiList = !emojis?.length ? UserInfoEmojiPreset.emojis.map((emoji) => ({ ...emoji, disabled: true })) : []

  const width = POPUP_WIDTH / Object.keys(emojiConfig?.sections).length

  useEffect(() => {
    store.PokerTables.setSelectedEmojiSectionId(selectedSectionId)
  }, [selectedSectionId])

  const renderItem = useRef(({ item }) => {
    return (
      <CustomTouchableOpacity disabled={item.disabled} activeOpacity={1} style={styles.EmojiContainer} onPress={() => onEmojiPress(item.id)}>
        <CustomImage style={styles.LottieIcon} source={item.image} tintColor={item.disabled ? colors.palette.grey2B : null} />
      </CustomTouchableOpacity>
    )
  }).current

  const setVisible = useRef((value: boolean) => {
    emojiContainerRef.current?.setNativeProps({ display: value ? 'flex' : 'none' })
  }).current

  useImperativeHandle(ref, () => ({ setVisible }))

  const LottieHeader = () => {
    return (
      <View style={styles.LottieHeaderContainer}>
        {
          Object.keys(emojiConfig?.sections).map(sectionKey => {
            if (!emojiConfig?.sections[sectionKey].enabled) {
              return null
            }
            let imageUrl = emojiConfig?.sections[sectionKey].imageUrl
            if (!imageUrl) {
              const sectionConfig = UserInfoEmojiPreset.emojis.find(item => item.id === Number(emojiConfig?.sections[sectionKey].imageId))
              imageUrl = sectionConfig?.image || UserInfoEmojiPreset.emojis[0].image
            } else {
              imageUrl = { uri: imageUrl }
            }
            return (
              <CustomTouchableOpacity
                style={[
                  styles.LottieHeaderButton,
                  sectionKey === selectedSectionId ? styles.SelectedLottieHeaderIconContainer : null,
                  { width },
                ]}
                key={sectionKey}
                onPress={() => setSelectedSectionId(sectionKey)}
              >
                <CustomImage resizeMode={'contain'} style={styles.LottieHeaderIcon} source={imageUrl} />
              </CustomTouchableOpacity>
            )
          })
        }
      </View>
    )
  }

  const LottieBody = () => {
    if (emojis.length) {
      return (
        <FlatList
          data={emojis}
          numColumns={NO_OF_EMOJIS_PER_ROW}
          renderItem={renderItem}
          keyExtractor={item => `${item.id}`}
          maxToRenderPerBatch={NO_OF_EMOJIS_PER_ROW * 2}
          columnWrapperStyle={styles.EmojiColumnContainer}
        />
      )
    } else {
      return (
        <View style={styles.EmptyEmojiContainer}>
          <EmojiListEmptyComponent />
          <FlatList
            data={emptyEmojiList.slice(0, 8)}
            numColumns={4}
            renderItem={renderItem}
            keyExtractor={item => `${item.id}`}
            maxToRenderPerBatch={8}
            columnWrapperStyle={styles.EmojiColumnContainer}
            scrollEnabled={false}
          />
        </View>
      )
    }
  }

  return (
    <View ref={emojiContainerRef} testID='game-table-player-info-emoji' style={styles.LottieContainer}>
      <LottieHeader />
      <LottieBody />
    </View>
  )
}))
