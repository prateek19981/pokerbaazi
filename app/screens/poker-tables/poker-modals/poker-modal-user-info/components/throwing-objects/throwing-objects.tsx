import { FlatList } from '@utils'
import React, { memo, useRef } from 'react'
import { useStores } from '@models'
import { AICMemberTag, AICTagTypes, CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './throwing-objects.styles'
import { View } from 'react-native'
import { EmojiPreset as UserInfoEmojiPreset, getEmojiImage } from '@assets'

export interface ThrowingObjectsProps {
  onThrowingObjectPress: (objectId: number) => void
  isSelfUserAICMember: boolean
}

export const ThrowingObjects = memo((props: ThrowingObjectsProps) => {

  const { onThrowingObjectPress, isSelfUserAICMember = false } = props

  const store = useStores()
  const throwableUsed = store.PokerTables.throwableUsed
  const newTagList = store.AppStaticConfigStore.throwableConfig?.newTag
  const throwableConfig = store.AppStaticConfigStore.throwableConfig

  const throwableData = UserInfoEmojiPreset.throwingObjects
    .filter((throwable) => throwableConfig?.throwables.includes(throwable.id))
    .sort((throwable1, throwable2) => {
      const throwable1Count = throwableUsed[`emojiId-${throwable1.id}`] || 0
      const throwable2Count = throwableUsed[`emojiId-${throwable2.id}`] || 0

      if (newTagList?.includes(throwable1.id) && throwable1Count < throwableConfig.newTagCount) {
        return -1
      } else if (newTagList?.includes(throwable2.id) && throwable2Count < throwableConfig.newTagCount) {
        return 1
      }
      const diff = throwable2Count - throwable1Count
      if (diff === 0) {
        const newTagThrowable1 = newTagList?.includes(throwable1.id)
        const newTagThrowable2 = newTagList?.includes(throwable2.id)
        if (newTagThrowable1 && !newTagThrowable2) {
          return -1
        } else if (newTagThrowable2 && !newTagThrowable1) {
          return 1
        }
      }
      return diff
    })

  const renderThrowingObjectItem = useRef(({ item }) => {
    const showNewTag = store.PokerTables.showNewTagOnThrowable(item.id)
    const isAicEnabledForTable = store.AppStaticConfigStore?.aicConfig?.table?.enabled
    const isPremiumEmoji = store.PokerTables.showAicPremiumTagOnThrowable(item.id)
    if (!isAicEnabledForTable && isPremiumEmoji) return
    const isBasicMember = isPremiumEmoji && !isSelfUserAICMember
    return (
      <CustomTouchableOpacity disabled={isBasicMember} activeOpacity={1} onPress={() => onThrowingObjectPress(item.id)}>
        <CustomImage style={[styles.ThrowObjectIcon, isBasicMember && styles.DisabledThrowIcon]} source={getEmojiImage(item.image)} />
        {showNewTag ? <CustomImage style={styles.ThrowObjectNewIcon} source={getEmojiImage('emoji_image_new_tag')} /> : null}
        {isPremiumEmoji && <AICMemberTag isDark={true} isAICMember={isSelfUserAICMember} type={AICTagTypes.Throwable} />}
      </CustomTouchableOpacity>
    )
  }).current

  return (
    <View style={styles.ThrowableContainer}>
      <FlatList
        horizontal={true}
        data={throwableData}
        renderItem={renderThrowingObjectItem}
        keyExtractor={item => `${item.id}`}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
})
