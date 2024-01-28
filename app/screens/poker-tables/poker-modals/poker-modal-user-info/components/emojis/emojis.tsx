import { FlatList, images } from '@utils'
import React, { memo, useEffect, useRef, useState } from 'react'
import { useStores } from '@models'
import { UserInfoEmojiPreset } from '../../poker-modal-user-info.presets'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '@components'
import { NO_OF_EMOJIS_PER_ROW, styles } from './emojis.styles'
import { POPUP_WIDTH } from '../../../constants'
import { View } from 'react-native'
import { colors } from '@theme'

interface EmojisProps {
  onEmojiPress: FunctionType
}

const EmojiListEmptyComponent = () => {
  return (
    <View style={styles.EmojiListEmptyTextContainer}>
      <CustomFastText style={styles.ComingSoon}>New Emoji's Coming Soon</CustomFastText>
    </View>
  )
}

export const Emojis = memo((props: EmojisProps) => {

  const { onEmojiPress } = props

  const store = useStores()

  const emojisUsed = store.PokerTables.emojiUsed
  const emojiConfig = store.AppStaticConfigStore.emojiConfig
  const newTagList = store.AppStaticConfigStore.emojiConfig?.newTag

  const isStoreEmojiSectionIdValid = Object.keys(emojiConfig?.sections)?.find(sectionKey => emojiConfig?.sections[sectionKey].enabled && sectionKey === store.PokerTables.selectedEmojiSectionId)
  const defaultEmojiSectionId = Object.keys(emojiConfig?.sections)?.filter(sectionKey => emojiConfig?.sections[sectionKey].enabled)[0] || store.PokerTables.selectedEmojiSectionId
  const [selectedSectionId, setSelectedSectionId] = useState(isStoreEmojiSectionIdValid ? store.PokerTables.selectedEmojiSectionId : defaultEmojiSectionId)

  const emojis = UserInfoEmojiPreset.emojis
    .filter(emoji => emojiConfig.sections[selectedSectionId]?.emojis?.includes(emoji.id))
    .sort((emoji1, emoji2) => {
      if (newTagList?.includes(emoji1.id) && emojisUsed[`emojiId-${emoji1.id}`] < emojiConfig.newTagCount) {
        return -1
      } else if (newTagList?.includes(emoji2.id) && emojisUsed[`emojiId-${emoji2.id}`] < emojiConfig.newTagCount) {
        return 1
      }
      const diff = emojisUsed[`emojiId-${emoji2.id}`] - emojisUsed[`emojiId-${emoji1.id}`]
      if (diff === 0) {
        const newTagThrowable1 = newTagList?.includes(emoji1.id)
        const newTagThrowable2 = newTagList?.includes(emoji2.id)
        if (newTagThrowable1 && !newTagThrowable2) {
          return -1
        } else if (newTagThrowable2 && !newTagThrowable1) {
          return 1
        }
      }
      return diff
    })

  console.log({ sections: JSON.stringify(emojiConfig.sections) })

  const emptyEmojiList = !emojis?.length ? UserInfoEmojiPreset.emojis.map((emoji) => ({ ...emoji, disabled: true })) : []

  const width = POPUP_WIDTH / Object.keys(emojiConfig?.sections).length

  useEffect(() => {
    store.PokerTables.setSelectedEmojiSectionId(selectedSectionId)
  }, [selectedSectionId])

  const renderItem = useRef(({ item }) => {
    const showNewTag = store.PokerTables.showNewTagOnEmoji(item.id)
    return (
      <CustomTouchableOpacity disabled={item.disabled} activeOpacity={1} style={styles.EmojiContainer} onPress={() => onEmojiPress(item.id)}>
        <CustomImage style={styles.LottieIcon} source={item.image} tintColor={item.disabled ? colors.palette.grey2B : null} />
        {showNewTag ? <CustomImage style={styles.EmojiNewIcon} source={images.emoji_image_new_tag} /> : null}
      </CustomTouchableOpacity>
    )
  }).current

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
    <View testID='game-table-player-info-emoji' style={styles.LottieContainer}>
      <LottieHeader />
      <LottieBody />
    </View>
  )
})
