import React, {memo, useMemo} from 'react'
import {Animated, StyleSheet, View,} from 'react-native'
import PropTypes from 'prop-types'

export const Pagination = memo((props) => {

  const {
    total,
    animateValue,
    theme
  } = props

  const dots = useMemo(() => {
    const Dots = []
    for (let i = 0; i < total; i += 1) {
      const opacity = animateValue.interpolate({
        inputRange: [i - 1, i, i + 1],
        outputRange: [0.2, 0.4, 0.2],
        extrapolate: 'clamp'
      })

      const additionalStyle = {
        opacity,
        marginLeft: i === 0 ? 0 : 8,
        backgroundColor: theme === 'dark' ? '#000' : '#fff',
      }

      Dots.push((
        <Animated.View
          key={`pagination-dot-${i}`}
          style={[
            styles.dot,
            additionalStyle,
          ]}
        />
      ))
    }
    return Dots
  }, [total])

  return (
    <View
      style={styles.container}
    >
      {dots}
    </View>
  )
})

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    bottom: '10%',
    flexDirection: 'row',
    justifyContent: 'center',
    left: 0,
    position: 'absolute',
    right: 0,
  },
  dot: {
    borderRadius: 3,
    height: 6,
    width: 6,
  },
})

Pagination.propTypes = {
  total: PropTypes.number.isRequired,
  theme: PropTypes.oneOf(['dark', 'light']),
  animateValue: PropTypes.any
}

Pagination.defaultProps = {
  theme: 'dark',
}
