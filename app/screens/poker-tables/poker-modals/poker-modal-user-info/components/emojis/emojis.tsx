import { FlatList } from '@utils'
import { EmojiPreset as UserInfoEmojiPreset, getEmojiImage, getImage } from '@assets'
import React, { FC, memo, useEffect, useMemo, useRef, useState } from 'react'
import { useStores } from '@models'
import { AICMemberTag, CustomFastText, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { IEmojiPreset } from '../../../../../../assets/images/images-emojis.ts'
import { NO_OF_EMOJIS_PER_ROW, styles } from './emojis.styles'
import { View } from 'react-native'
import { colors } from '@theme'

export interface EmojisProps {
  onEmojiPress: (emojiId: number) => void
  isSelfUserAICMember: boolean
}

const EmojiListEmptyComponent: FC = () => (
  <View style={styles.EmojiListEmptyTextContainer}>
    <CustomFastText style={styles.ComingSoon}>{'New Emoji\'s Coming Soon'}</CustomFastText>
  </View>
)

const RECENT_EMOJI_SECTION_KEY = 'recent'

export const Emojis = memo((props: EmojisProps) => {

  const { onEmojiPress, isSelfUserAICMember = false } = props

  const store = useStores()

  const emojisUsed = store.PokerTables.emojiUsed
  const emojiConfig = store.AppStaticConfigStore.emojiConfig
  const newTagList = store.AppStaticConfigStore.emojiConfig?.newTag

  const recentlyUsedEmojis = useMemo(() => {
    let recentEmojis: IEmojiPreset[] = []
    UserInfoEmojiPreset.emojis
      .filter(emoji => emojiConfig?.sections[0]?.emojis?.includes(emoji.id) || emojiConfig?.aicPremium?.includes(emoji.id))
      .forEach(emoji => {
        if (emojisUsed[`emojiId-${emoji.id}`] > 0) {
          if (emoji) {
            recentEmojis.push({ ...emoji, count: emojisUsed[`emojiId-${emoji.id}`] || 0 })
          }
        }
      })
    if (recentEmojis.length) {
      recentEmojis.sort((emoji1, emoji2) => emoji1.count > emoji2.count ? -1 : 1)
      recentEmojis = recentEmojis.slice(0, 10)
      newTagList.forEach((newEmojiId: number) => {
        if (!recentEmojis.find(recentEmoji => recentEmoji.id === newEmojiId)) {
          const newEmoji = UserInfoEmojiPreset.emojis.find(emoji => emoji.id === newEmojiId)
          if (newEmoji) {
            recentEmojis.unshift(newEmoji)
          }
        }
      })
    }
    return recentEmojis
  }, [])

  const isRecentSectionIdValid = store.PokerTables.selectedEmojiSectionId === RECENT_EMOJI_SECTION_KEY && recentlyUsedEmojis.length

  const isStoreEmojiSectionIdValid = isRecentSectionIdValid || Object.keys(emojiConfig?.sections)?.find(sectionKey => emojiConfig?.sections[sectionKey]?.enabled && sectionKey === store.PokerTables.selectedEmojiSectionId)
  const defaultEmojiSectionId = recentlyUsedEmojis.length ? RECENT_EMOJI_SECTION_KEY : Object.keys(emojiConfig?.sections)?.find(sectionKey => emojiConfig?.sections[sectionKey]?.enabled) || store.PokerTables.selectedEmojiSectionId
  const [selectedSectionId, setSelectedSectionId] = useState(isStoreEmojiSectionIdValid ? store.PokerTables.selectedEmojiSectionId : defaultEmojiSectionId)

  const emojis = selectedSectionId === RECENT_EMOJI_SECTION_KEY
    ? recentlyUsedEmojis
    : UserInfoEmojiPreset.emojis
      .filter(emoji => emojiConfig?.sections[selectedSectionId]?.emojis?.includes(emoji.id))
      .sort((emoji1, emoji2) => {
        if (newTagList?.includes(emoji1.id) && emojisUsed[`emojiId-${emoji1.id}`] < emojiConfig?.newTagCount) {
          return -1
        } else if (newTagList?.includes(emoji2.id) && emojisUsed[`emojiId-${emoji2.id}`] < emojiConfig?.newTagCount) {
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

  const emptyEmojiList = !emojis?.length ? UserInfoEmojiPreset.emojis.map((emoji) => ({ ...emoji, disabled: true })) : []

  useEffect(() => {
    store.PokerTables.setSelectedEmojiSectionId(selectedSectionId)
  }, [selectedSectionId])
  const isAicEnabledForTable = store.AppStaticConfigStore?.aicConfig?.table?.enabled
  const renderItem = useRef(({ item }) => {
    const showNewTag = store.PokerTables.showNewTagOnEmoji(item.id)
    const isPremiumEmoji = store.PokerTables.showAicPremiumTagOnEmoji(item.id)
    if (!isAicEnabledForTable && isPremiumEmoji) return
    const isBasicMember = isPremiumEmoji && !isSelfUserAICMember
    return (
      <CustomTouchableOpacity disabled={item.disabled || isBasicMember} activeOpacity={1} style={styles.EmojiContainer} onPress={() => onEmojiPress(item.id)}>
        <CustomImage style={[styles.LottieIcon, isBasicMember && styles.DisabledLottieIcon]} source={getEmojiImage(item.image)} tintColor={item.disabled ? colors.palette.grey2B : null} />
        {showNewTag ? <CustomImage style={styles.EmojiNewIcon} source={getEmojiImage('emoji_image_new_tag')} /> : null}
        {isPremiumEmoji && <AICMemberTag isDark={true} isAICMember={isSelfUserAICMember} />}
      </CustomTouchableOpacity>
    )
  }).current

  const LottieHeader: FC = () => (
    <View style={styles.LottieHeaderContainer}>
      {
        recentlyUsedEmojis.length
          ? (
            <CustomTouchableOpacity
              style={[
                styles.LottieHeaderButton,
                RECENT_EMOJI_SECTION_KEY === selectedSectionId ? styles.SelectedLottieHeaderIconContainer : {}
              ]}
              key={RECENT_EMOJI_SECTION_KEY}
              onPress={() => setSelectedSectionId(RECENT_EMOJI_SECTION_KEY)}
            >
              <Icon size={20} name={'watch'} color={colors.palette.greyA2} />
            </CustomTouchableOpacity>
          )
          : null
      }
      {
        Object.keys(emojiConfig?.sections).map(sectionKey => {
          if (!emojiConfig?.sections[sectionKey]?.enabled) {
            return null
          }
          const isAicEmoji = emojiConfig?.aicPremium?.includes(emojiConfig?.sections?.[sectionKey]?.imageId)

          if (isAicEmoji && !isAicEnabledForTable) {
            return null
          }
          let imageUrl = emojiConfig?.sections[sectionKey]?.imageUrl
          if (!imageUrl) {
            const sectionConfig = UserInfoEmojiPreset.emojis.find(item => item.id === Number(emojiConfig?.sections[sectionKey]?.imageId))
            imageUrl = getEmojiImage(sectionConfig?.image || UserInfoEmojiPreset.emojis[0].image)
          } else {
            imageUrl = { uri: imageUrl }
          }
          return (
            <CustomTouchableOpacity
              style={[
                styles.LottieHeaderButton,
                sectionKey === selectedSectionId ? styles.SelectedLottieHeaderIconContainer : {}
              ]}
              key={sectionKey}
              onPress={() => setSelectedSectionId(sectionKey)}
            >
              <CustomImage contentFit={'contain'} style={styles.LottieHeaderIcon} source={imageUrl} />
              {isAicEmoji && <CustomImage source={getImage('aic_member_icon')} contentFit={'contain'} style={styles.EmojiAicIcon} />}
            </CustomTouchableOpacity>
          )
        })
      }
    </View>
  )

  const LottieBody: FC = () => {
    if (emojis?.length) {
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
            data={emptyEmojiList?.slice(0, 8)}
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
