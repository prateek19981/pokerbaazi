import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback } from 'react'
import { StyleProp, ViewStyle } from 'react-native'

import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'

import { styles } from './fire-likes-button.styles.ts'

interface FireLikesButtonProps {
  userId: string
  containerStyle?: StyleProp<ViewStyle>
  onPress?: () => void
}

export const FireLikesButton: React.FC<FireLikesButtonProps> = observer((props) => {
  const store = useStores()
  const { npsUserFireLikes } = store.NPSStore
  const { userId, containerStyle, onPress } = props

  const onFireLike = useCallback(() => {
    onPress?.()
    store.NPSStore.updatedNpsUserFireLikes(userId)
  }, [store.NPSStore, userId])

  return (
    <CustomTouchableOpacity style={[styles.AnimationImageContainer, containerStyle]} onPress={onFireLike}>
      <CustomImage source={getImage('nps_fire')} style={styles.AnimationImage} />
      <CustomText style={styles.AnimationCount}>{convertNumberToCommasKLC(npsUserFireLikes?.[userId] || 0)}</CustomText>
    </CustomTouchableOpacity>
  )
})
