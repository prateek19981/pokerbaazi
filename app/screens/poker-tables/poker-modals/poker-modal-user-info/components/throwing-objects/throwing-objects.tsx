import { FlatList } from '@utils'
import React, { memo, useRef } from 'react'
import { useStores } from '@models'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './throwing-objects.styles'
import { View } from 'react-native'
import { EmojiPreset as UserInfoEmojiPreset, getEmojiImage } from '@assets'

interface ThrowingObjectsProps {
  onThrowingObjectPress: any
}

export const ThrowingObjects = memo((props: ThrowingObjectsProps) => {

  const { onThrowingObjectPress } = props

  const store = useStores()
  const throwableUsed = store.PokerTables.throwableUsed
  const newTagList = store.AppStaticConfigStore.throwableConfig?.newTag
  const throwableConfig = store.AppStaticConfigStore.throwableConfig

  const throwables = UserInfoEmojiPreset.throwingObjects
    .filter((throwable) => throwableConfig?.throwables.includes(throwable.id))
    .sort((throwable1, throwable2) => {
      if (newTagList?.includes(throwable1.id) && throwableUsed[`emojiId-${throwable1.id}`] < throwableConfig.newTagCount) {
        return -1
      } else if (newTagList?.includes(throwable2.id) && throwableUsed[`emojiId-${throwable2.id}`] < throwableConfig.newTagCount) {
        return 1
      }
      const diff = throwableUsed[`emojiId-${throwable2.id}`] - throwableUsed[`emojiId-${throwable1.id}`]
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
    return (
      <CustomTouchableOpacity activeOpacity={1} onPress={() => onThrowingObjectPress(item.id)}>
        <CustomImage style={styles.ThrowObjectIcon} source={getEmojiImage(item.image)} />
        {showNewTag ? <CustomImage style={styles.ThrowObjectNewIcon} source={getEmojiImage('emoji_image_new_tag')} /> : null}
      </CustomTouchableOpacity>
    )
  }).current

  return (
    <View style={styles.ThrowableContainer}>
      <FlatList
        horizontal={true}
        data={throwables}
        renderItem={renderThrowingObjectItem}
        keyExtractor={item => `${item.id}`}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
})
