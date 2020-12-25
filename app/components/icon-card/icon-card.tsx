import React, { forwardRef, useMemo, useRef, useCallback, useImperativeHandle } from 'react'
import { Animated, Image, Easing, View } from 'react-native'

import { isNumber, Device } from '@utils'
import { IconCardProps } from './icon-card.props'
import { styles } from './icon-card.styles'
import { cardBack, cardDecks } from './assets/index'

const getIcon = (deck, card) => {
  const iconDeck = cardDecks[deck]
  return iconDeck[card] || cardBack.back
}

export const IconCard = forwardRef((props: IconCardProps, ref) => {
  const { animated, supportHighlight, supportDim, deck = 'line', card, style } = props

  const imageRef = useRef(null)
  const Icon = getIcon(deck, card)
  const Tag = animated ? Animated.View : View

  const dim = useRef(new Animated.Value(0)).current
  const highlight = useRef(new Animated.Value(0)).current

  const metadata = useMemo(() => {
    return {
      dim: {
        opacity: dim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.75],
        }),
      },
      highlight: {
        opacity: highlight,
      },
    }
  }, [])

  const setDim = useCallback((toggle = true, duration = 75, time = 0) => {
    const toValue = toggle ? 1 : 0
    if (isNumber(time) && time < duration) {
      time > 0 && dim.setValue(toggle ? time / duration : 1 - time / duration)
      Animated.timing(dim, {
        toValue,
        duration,
        useNativeDriver: true,
        easing: Easing.linear,
      }).start()
    } else {
      dim.setValue(toValue)
    }
  }, [])

  const setHighlight = useCallback((toggle = true, duration = 75, time = 0) => {
    const toValue = toggle ? 1 : 0
    if (isNumber(time) && time < duration) {
      time > 0 && highlight.setValue(toggle ? time / duration : 1 - time / duration)
      Animated.timing(highlight, {
        toValue,
        duration,
        useNativeDriver: true,
        easing: Easing.linear,
      }).start()
    } else {
      highlight.setValue(toValue)
    }
  }, [])

  const setIcon = useCallback(icon => {
    if (imageRef.current) {
      const key = Device.isIOS ? 'source' : 'src'
      const source = Image.resolveAssetSource(getIcon(deck, icon))
      imageRef.current.setNativeProps({ [key]: [source] })
    }
  }, [imageRef.current])

  useImperativeHandle(ref, () => ({ setIcon, setDim, setHighlight }))

  return (
    <>
      <Tag {...props} style={[styles.Container, style]}>
        {Icon ? <Image ref={imageRef} style={styles.Image} source={Icon} /> : null}
      </Tag>
      {supportHighlight ? (
        <Animated.View style={[styles.Container, style, styles.Highlight, metadata.highlight]} />
      ) : null}
      {supportDim ? <Animated.View style={[styles.Container, style, styles.Dim, metadata.dim]} /> : null}
    </>
  )
})
