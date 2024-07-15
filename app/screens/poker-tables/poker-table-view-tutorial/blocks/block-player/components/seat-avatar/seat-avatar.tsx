import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'

import { CustomImage } from '@components'
import { images } from '@utils'
import { styles } from './seat-avatar.styles'
import { Logger } from '@baazi-games/rn-services-logger'
import { useStores } from '@models'
import { View } from 'react-native'
import { getAvatarIcon, getAvatarImage } from '@assets'
import { ACTIVE_AVATAR } from '@constants'

const avatarRing = images.image_frame_avatar
const defaultAvatarImage = getAvatarImage(getAvatarIcon())

export interface SeatAvatarRef {
  setAvatar?: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) => void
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

    setAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string = '') => {
      if (avatarImageRef.current) {
        Logger.log(`block-player setAvatar fn avatarId ${avatarId} current avatar id - ${avatarValueRef.current}`)
        Logger.log(`block-player setAvatar fn activeAvatar ${avatarId}, avatar External uri - ${avatarValueRef.current}`)

        if (activeAvatar === ACTIVE_AVATAR.EXTERNAL && avatarExternalImage) {
          Logger.log(`setting avatar external`)
          const source = { uri: avatarExternalImage }
          avatarImageRef.current?.setNativeProps({ source })
        } else {
          Logger.log(`setting avatar internal`)
          const source = getAvatarImage(getAvatarIcon(avatarId, store))
          avatarValueRef.current = avatarId
          avatarImageRef.current?.setNativeProps({ source })
        }
      }
    },

  }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} contentFit={'contain'} source={defaultAvatarImage} ref={avatarImageRef} />
      <CustomImage style={styles.AvatarRing} contentFit={'contain'} source={avatarRing} />
    </View>
  )
})
