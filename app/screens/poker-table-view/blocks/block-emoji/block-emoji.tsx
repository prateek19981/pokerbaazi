import React, { forwardRef, memo, Ref, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { LottieView } from '@components'

interface BlockEmojiProps {
  point
}

export const BlockEmoji: React.FunctionComponent<BlockEmojiProps> = memo(
  forwardRef((props: BlockEmojiProps, ref: Ref<any>) => {
    const { point } = props
    const emojiRef = useRef<View>(null)

    const showEmoji = useRef(index => {
      emojiRef.current.setNativeProps({ display: 'flex' })
    })

    const hideEmoji = useRef(index => {
      emojiRef.current.setNativeProps({ display: 'none' })
    })

    const anim = useMemo(() => {
      const transform = [{ translateX: point.x }, { translateY: point.y }]
      return {
        transform,
      }
    }, [point])

    return <View ref={emojiRef}>
      {/* <LottieView source={}/> */}
    </View>
  }),
)
