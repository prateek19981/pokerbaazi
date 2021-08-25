import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import {
  Image,
  Text, TouchableOpacity, TouchableWithoutFeedback,
  View,
} from 'react-native'
import { colors, fonts, Icon } from '@theme'
import { HomeFreeLessonsProps } from './home-free-lessons.props'
import { styles } from './home-free-lessons.styles'
import { CustomImage } from '@components'

export const HomeFreeLessons: React.FunctionComponent<HomeFreeLessonsProps> = memo((props: HomeFreeLessonsProps) => {
  const {
    thumbnailSource,
    lesson = () => null,
    gameType,
    audience,
    duration,
    title,
    style,
  } = props

  return (
    <View style={style}>
      <TouchableOpacity style={styles.MH} onPress={lesson} activeOpacity={0.6}>
        <CustomImage source={thumbnailSource}
          style={styles.Thumbnail} />
        <View style={styles.DetailContainer}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.Tag}>{gameType}</Text>
            <Text style={styles.Tag}>{audience}</Text>
          </View>
          <Text style={styles.Duration}>{duration}</Text>
        </View>
        <Text numberOfLines={2}
          style={styles.Title}>{title}</Text>
      </TouchableOpacity>
    </View>
  )
})
