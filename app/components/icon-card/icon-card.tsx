import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'

import { isNumber } from '@utils'
import { IconCardProps } from './icon-card.props'
import { styles } from './icon-card.styles'
import { cardBack, cardDecks } from './assets/index'
import { CustomImage } from '../custom-image/custom-image'

const getIcon = (deck: string, type: string, card: string) => {
  const isTabDeck = deck === 'tab'
  const iconDeck = isTabDeck ? cardDecks[deck] : cardDecks[deck][type]
  return iconDeck[card] || cardBack[type]
}

export const IconCard = forwardRef((props: IconCardProps, ref) => {
  const { animated, supportHighlight, supportDim, deck = 'line', deckType = 'classic', card, style } = props

  const iconSource = getIcon(deck, deckType, card)

  const imageRef = useRef(null)
  const imageContainerRef = useRef(null)

  const dim = useRef(new Animated.Value(0)).current
  const highlight = useRef(new Animated.Value(0)).current

  const iconRef = useRef<string>()
  const deckTypeRef = useRef<string>(deckType)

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

  const setIcon = useRef((icon: string, deckType?: string) => {
    if (imageRef.current && (icon !== iconRef.current || deckType !== deckTypeRef.current)) {

      iconRef.current = icon

      if (deckType) {
        deckTypeRef.current = deckType
      }

      const source = getIcon(deck, deckTypeRef.current, icon)
      imageRef.current.setNativeProps({ source: source })
    }
  }).current

  const setDeckType = useRef((deckType: string) => {
    if (deckType) {
      setIcon(iconRef.current, deckType)
    }
  }).current

  const setNativeProps = useRef((nativeProps: object) => {
    imageContainerRef.current.setNativeProps(nativeProps)
  }).current

  useEffect(() => {
    deckTypeRef.current = deckType
  }, [deckType])

  useEffect(() => {
    iconRef.current = card
  }, [card])

  useImperativeHandle(ref, () => ({ setIcon, setDim, setHighlight, setDeckType, setNativeProps }))

  return (
    <>
      {animated
        ? <Animated.View {...props} ref={imageContainerRef} style={[styles.Container, style]}>
          {iconSource ? <CustomImage resizeMode={'contain'} ref={imageRef} style={styles.Image} source={iconSource} /> : null}
        </Animated.View>
        : <View {...props} ref={imageContainerRef} style={[styles.Container, style]}>
          {iconSource ? <CustomImage resizeMode={'contain'} ref={imageRef} style={styles.Image} source={iconSource} /> : null}
        </View>
      }

      {supportHighlight ? (<Animated.View style={[styles.Container, style, styles.Highlight, metadata.highlight]} />) : null}
      {supportDim ? <Animated.View style={[styles.Container, style, styles.Dim, metadata.dim]} /> : null}
    </>
  )
})
