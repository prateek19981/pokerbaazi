import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { CustomText, CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'

import { styles } from './reply-outer-container.style'
import { ReplyBoxData } from '../../poker-modal-chat.props'
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '@utils'

export interface ReplyOuterContainerProps {
  initialData: ReplyBoxData
}

export interface ReplyOuterContainerRef {
  showReplyBox: (data: ReplyBoxData) => void
  closeReplyBox: () => void
  getReplyBoxData: () => ReplyBoxData
}

export const ReplyOuterContainer = memo(forwardRef((props: ReplyOuterContainerProps, ref: Ref<ReplyOuterContainerRef>) => {

  const { initialData = null } = props

  const [replyData, setReplyData] = useState<ReplyBoxData>(initialData)
  const replyValue = useSharedValue(0, true)

  const replyStyle = useAnimatedStyle(() => {
    const height = interpolate(replyValue.value, [0, 1], [0, 48], Extrapolation.CLAMP)
    const opacity = interpolate(replyValue.value, [0, 1], [0, 1], Extrapolation.CLAMP)
    return {
      height,
      opacity,
    }
  })

  const showReplyBox = useRef((data: ReplyBoxData) => {
    setReplyData(data)
  }).current

  const closeReplyBox = useRef(() => {
    setReplyData(null)
  }).current

  const getReplyBoxData = useCallback(() => {
    return replyData
  }, [replyData])

  useEffect(() => {
    animateTiming(replyValue, replyData ? 1 : 0, { duration: 300 })
  }, [replyData])

  useImperativeHandle(ref, () => ({ showReplyBox, closeReplyBox, getReplyBoxData }))

  return (
    <Animated.View style={[styles.ReplyContainer, replyStyle]}>
      <View style={styles.ReplyTextContainer}>
        <CustomText style={styles.ReplyUserNameText}>{replyData?.username}</CustomText>
        <CustomText style={styles.ReplyMessageText} numberOfLines={1}>{replyData?.message}</CustomText>
      </View>
      <CustomTouchableOpacity style={styles.CloseButtonContainer} onPress={closeReplyBox} hitSlop={styles.CloseButtonHitSlop}>
        <Icon name={'header-cross'} size={16} color={colors.palette.blue5A} />
      </CustomTouchableOpacity>
    </Animated.View>
  )

}))
