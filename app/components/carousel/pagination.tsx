import React, { memo, useMemo } from 'react'
import { View, Animated } from 'react-native'

import { PaginationProps } from './pagination.props'
import { styles } from './pagination.styles'

export const Pagination = memo((props: PaginationProps) => {
  const {
    total,
    animatedIndex,
    theme = 'dark',
  } = props

  const dots = useMemo(() => {
    const dotsList = []
    for (let i = 0; i < total; i += 1) {
      const opacity = animatedIndex.interpolate({
        inputRange: [i - 1, i, i + 1],
        outputRange: [0.2, 0.4, 0.2],
        extrapolate: 'clamp',
      })

      const additionalStyle = {
        opacity,
        marginLeft: i === 0 ? 0 : 8,
        backgroundColor: theme === 'dark' ? '#000' : '#fff',
      }

      dotsList.push((
        <Animated.View
          key={`pagination-dot-${i}`}
          style={[
            styles.Dot,
            additionalStyle,
          ]}
        />
      ))
    }
    return dotsList
  }, [animatedIndex, theme, total])

  return (
    <View
      style={styles.Container}
    >
      {dots}
    </View>
  )
})
