import { FlatList, images } from '@utils'
import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { UserInfoEmojiPreset } from '../../../poker-modal-user-info/poker-modal-user-info.presets'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './throwing-objects.styles'
import { View } from 'react-native'

interface ThrowingObjectsProps {
  onThrowingObjectPress: any
}

export interface ThrowingObjectsRef {
  setVisible: (value: boolean) => void,
}

export const ThrowingObjects = observer(forwardRef((props: ThrowingObjectsProps, ref: ForwardedRef <ThrowingObjectsRef>) => {

  const { onThrowingObjectPress } = props

  const throwingObjectsContainerRef = useRef<View>(null)

  const store = useStores()
  const throwableUsed = store.PokerTables.throwableUsed
  const newTagList = store.AppStaticConfigStore.throwableConfig?.newTag
  const throwableConfig = store.AppStaticConfigStore.throwableConfig

  const throwables = UserInfoEmojiPreset.throwingObjects
    .filter((throwable) => throwableConfig?.throwables.includes(throwable.id))
    .sort((throwable1, throwable2) => {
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
        <CustomImage style={styles.ThrowObjectIcon} source={item.image} />
        {showNewTag ? <CustomImage style={styles.ThrowObjectNewIcon} source={images.emoji_image_new_tag} /> : null}
      </CustomTouchableOpacity>
    )
  }).current

  const setVisible = useRef((value: boolean) => {
    throwingObjectsContainerRef.current?.setNativeProps({ display: value ? 'flex' : 'none' })
  }).current

  useImperativeHandle(ref, () => ({ setVisible }))

  return (
    <View ref={throwingObjectsContainerRef} style={styles.ThrowableContainer}>
      <FlatList
        horizontal={true}
        data={throwables}
        renderItem={renderThrowingObjectItem}
        keyExtractor={item => `${item.id}`}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
}))
