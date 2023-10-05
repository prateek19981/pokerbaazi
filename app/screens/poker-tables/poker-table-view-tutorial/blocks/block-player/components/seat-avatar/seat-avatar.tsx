import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'

import { CustomImage } from '@components'
import { getAvatarIcon, images } from '@utils'
import { styles } from './seat-avatar.styles'
import { Logger } from '@baazi-games/rn-services-logger'
import { useStores } from '@models'
import { View } from 'react-native'

const avatarRing = images.image_frame_avatar
const defaultAvatarImage = images[getAvatarIcon()]

export interface SeatAvatarRef {
  getAvatar?: () => number
  setAvatar?: (avatarId: number) => void
}

export interface SeatAvatarProps {
  ref: Ref<SeatAvatarRef>
  avatar?: number
}

export const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props

  const store = useStores()

  const avatarImageRef = useRef(null)
  const avatarValueRef = useRef<number>(avatar)

  useImperativeHandle(ref, () => ({

    getAvatar: () => {
      return avatarValueRef.current
    },

    setAvatar: (avatarId: number) => {
      Logger.log(`block-player setAvatar fn avatarId ${avatarId} current avatar id - ${avatarValueRef.current}`)
      if (avatarImageRef.current && (avatarId !== avatarValueRef.current)) {
        Logger.log(`setting avatar`)
        const source = images[getAvatarIcon(avatarId, store)]
        avatarValueRef.current = avatarId
        avatarImageRef.current?.setNativeProps({ source })
      }
    },

  }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} resizeMode={'contain'} source={defaultAvatarImage} ref={avatarImageRef} />
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={avatarRing} />
    </View>
  )
})
