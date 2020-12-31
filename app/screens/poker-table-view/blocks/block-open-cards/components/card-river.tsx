import React, { useMemo, useImperativeHandle, useRef, useCallback } from 'react'
import { Animated, View } from 'react-native'

import { getTransXValue, getY, translateZ } from '@utils'

import { IconCard } from '@components'
import { CardProps } from './card.props'
import ShadowInside from './shadow-inside'
import { styles } from './card-river.styles'

const {
  Value,
  add,
  subtract,
  multiply
} = Animated

const steps = {
  start: 0,
  rotateSmall: 0.5,
  second: 1,
  rotateLarge: 1.5,
  finish: 2,
  all: [0, 0.5, 1, 1.5, 2]
}

function CardRiver({
  height,
  translateZValue = 1,
  perspective = 1000,
  width,
  scaleRatio = 1,
  animatedValue = new Value(0),
  shadow,
  style,
  cardRef,
  ...props
}: CardProps) {
  // all animation should have values from 0 until 1
  const _animatedValue = useRef(animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [steps.start, steps.finish],
    extrapolate: 'clamp',
  })).current

  const size = {
    width: width * scaleRatio,
    height: height * scaleRatio
  }

  const sideWidth = {
    small: size.width / 4,
    large: size.width / 4 * 3
  }

  const {
    // transform
    faceSmallTransform,
    faceLargeTransform,
    backLargeTransform,
    backSmallTransform,
    containerTransform,

    // shadow inside
    backLargeShadowOpacity,
    faceLargeShadowOpacity,
    backSmallShadowOpacity,
    faceSmallShadowOpacity,
  } = useMemo(() => {
    const rotateYSmall = _animatedValue.interpolate({
      inputRange: [steps.start, steps.second],
      outputRange: ['0deg', '180deg'],
      extrapolate: 'clamp',
    })

    const rotateYLarge = _animatedValue.interpolate({
      inputRange: [steps.second, steps.finish],
      outputRange: ['0deg', '180deg'],
      extrapolate: 'clamp',
    })

    // calculation of scale for large size sides
    const scaleLarge = translateZ(
      perspective,
      getY(
        sideWidth.large / 2,
        _animatedValue.interpolate({
          inputRange: [steps.second, steps.finish],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })
      )
    )

    // calculation of scale for second part of animation for small size sides
    const scaleSmall = translateZ(
      perspective,
      getY(
        sideWidth.large,
        _animatedValue.interpolate({
          inputRange: [steps.second, steps.finish],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })
      )
    )

    // calculation of scale for first part animation for small size sides
    const scaleSmallFirst = translateZ(
      perspective,
      getY(
        sideWidth.small / 2,
        _animatedValue.interpolate({
          inputRange: [steps.start, steps.second],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })
      )
    )

    // calculation of scale additional distance from table to card
    const additionalScale = subtract(
      translateZ(
        perspective,
        multiply(
          translateZValue - sideWidth.large,
          _animatedValue.interpolate({
            inputRange: [1, 1.5, 2],
            outputRange: [0, 1, 0],
            extrapolate: 'clamp'
          })
        ),
      ),
      1
    )

    const translateXSmallFirst = getTransXValue(
      sideWidth.small / 2,
      _animatedValue.interpolate({
        inputRange: [steps.start, steps.second],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })
    )

    const translateXSmall = getTransXValue(
      sideWidth.large / 2,
      // it is necessary because your figure describes an oval
      // and not a circle, it is necessary to correct it in the future
      // investigate dependency between x and Y
      _animatedValue.interpolate({
        inputRange: [steps.second, 1.08, 1.5, 1.92, steps.finish],
        outputRange: [0, 0.04, 0.5, 0.94, 1],
        extrapolate: 'clamp',
      }),
    )

    const smallTransform = [
      { perspective },
      { translateX: translateXSmallFirst },
      { translateX: translateXSmall },
      { rotateY: rotateYSmall },
      { scale: scaleSmallFirst },
      { scale: add(additionalScale, scaleSmall) }
    ]

    return {
      faceSmallTransform: [
        ...smallTransform,
        { rotateY: '180deg' },
      ],
      backSmallTransform: smallTransform,
      faceLargeTransform: [
        { perspective },
        { rotateY: '180deg' },
        { rotateY: rotateYLarge },
        { scale: add(additionalScale, scaleLarge) }
      ],
      backLargeTransform: [
        { perspective },
        { rotateY: rotateYLarge },
        { scale: add(additionalScale, scaleLarge) }
      ],
      containerTransform: [{
        translateX: _animatedValue.interpolate({
          inputRange: [steps.second, steps.finish],
          outputRange: [0, -sideWidth.small],
          extrapolate: 'clamp',
        })
      }],
      backLargeShadowOpacity: _animatedValue.interpolate({
        inputRange: steps.all,
        outputRange: [0, 0.6, 0.6, 0.8, 0.8],
        extrapolate: 'clamp',
      }),
      faceLargeShadowOpacity: _animatedValue.interpolate({
        inputRange: steps.all,
        outputRange: [0, 0, 0.8, 0.6, 0],
        extrapolate: 'clamp',
      }),
      backSmallShadowOpacity: _animatedValue.interpolate({
        inputRange: steps.all,
        outputRange: [0, 0.8, 0, 0, 0],
        extrapolate: 'clamp',
      }),
      faceSmallShadowOpacity: _animatedValue.interpolate({
        inputRange: steps.all,
        outputRange: [0, 0.8, 0, 0.8, 0],
        extrapolate: 'clamp',
      }),
    }
  }, [_animatedValue, perspective, sideWidth.large, sideWidth.small, translateZValue])

  const refs = useRef([]).current

  const setIcon = useCallback((icon: string, deckType?: string) => {
    refs.forEach((ref) => {
      ref.setIcon(icon, deckType)
    })
  }, [])

  const setDeckType = useCallback((deckType: string) => {
    refs.forEach((ref) => {
      ref.setDeckType(deckType)
    })
  }, [])

  useImperativeHandle(cardRef, () => ({ setIcon, setDeckType }))

  return (
    <Animated.View
      style={[
        shadow,
        styles.card,
        size,
        style,
        {
          transform: [
            ...containerTransform,
            ...(style.transform ? style.transform : [])
          ]
        }
      ]}
    >
      <Animated.View
        style={[
          styles.side,
          styles.backLarge,
          { width: sideWidth.small * 3 },
          { transform: backLargeTransform },
        ]}>

        <IconCard
          style={size}
        />

        <ShadowInside
          {...size}
          width={sideWidth.small * 3}
          opacity={backLargeShadowOpacity}
          position="right"
          scaleRatio={scaleRatio}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.faceLarge,
          styles.side,
          { width: sideWidth.small * 3 },
          { transform: faceLargeTransform },
        ]}>
        <IconCard
          style={size}
          ref={(ref) => { refs[0] = ref }}
          {...props}
        />

        <ShadowInside
          {...size}
          width={sideWidth.small * 3}
          opacity={faceLargeShadowOpacity}
          position="left"
          scaleRatio={scaleRatio}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.side,
          styles.backSmall,
          { ...size, width: sideWidth.small },
          { transform: backSmallTransform },
        ]}>
        <IconCard style={size} />
        <ShadowInside
          {...size}
          width={sideWidth.small * 2}
          opacity={backSmallShadowOpacity}
          position="left"
          scaleRatio={scaleRatio}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.side,
          styles.faceSmall,
          { width: sideWidth.small },
          { transform: faceSmallTransform },
        ]}>
        <IconCard
          ref={(ref) => { refs[1] = ref }}
          style={size}
          {...props}
        />
        <ShadowInside
          {...size}
          width={sideWidth.small * 2}
          opacity={faceSmallShadowOpacity}
          position="right"
          scaleRatio={scaleRatio}
        />
      </Animated.View>

    </Animated.View>
  )
}

export default CardRiver
