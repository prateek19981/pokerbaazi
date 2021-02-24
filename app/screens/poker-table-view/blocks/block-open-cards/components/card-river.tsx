import React, { useMemo, useImperativeHandle, useRef, useCallback } from 'react'
import { Animated, View } from 'react-native'

import { getTransXValue, sin, translateZ } from '@utils'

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
      sin(
        _animatedValue.interpolate({
          inputRange: [steps.second, steps.finish],
          outputRange: [0, Math.PI],
          extrapolate: 'clamp',
        }),
        sideWidth.large / 2
      )
    )

    // calculation of scale for second part of animation for small size sides
    const scaleSmall = translateZ(
      perspective,
      sin(
        _animatedValue.interpolate({
          inputRange: [steps.second, steps.finish],
          outputRange: [0, Math.PI],
          extrapolate: 'clamp',
        }),
        sideWidth.large
      )
    )

    // calculation of scale for first part animation for small size sides
    const scaleSmallFirst = translateZ(
      perspective,
      sin(
        _animatedValue.interpolate({
          inputRange: [steps.start, steps.second],
          outputRange: [0, Math.PI],
          extrapolate: 'clamp',
        }),
        sideWidth.small / 2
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
        outputRange: [0, Math.PI],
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
        outputRange: [0, 0.04 * Math.PI, 0.5 * Math.PI, 0.94 * Math.PI, Math.PI],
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

  const frontCardRefs = useRef([]).current
  const backCardRefs = useRef([]).current

  const setIcon = useRef((icon: string, frontDeckType?: string, backDeckType?: string) => {
    frontCardRefs.forEach(ref => ref.setIcon(icon, frontDeckType))
    backCardRefs.forEach(ref => ref.setIcon('CB', backDeckType))
  }).current

  const setDeckType = useRef((frontDeckType: string, backDeckType: string) => {
    frontCardRefs.forEach(ref => ref.setDeckType(frontDeckType))
    backCardRefs.forEach(ref => ref.setDeckType(backDeckType))
  }).current

  const setHighlight = useRef((highlight: boolean) => frontCardRefs.forEach(ref => ref.setHighlight(highlight))).current

  useImperativeHandle(cardRef, () => ({ setIcon, setDeckType, setHighlight }))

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
          ref={(ref) => { backCardRefs[0] = ref }}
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
          ref={(ref) => { frontCardRefs[0] = ref }}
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
        <IconCard
          ref={(ref) => { backCardRefs[1] = ref }}
          style={size}
        />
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
          ref={(ref) => { frontCardRefs[1] = ref }}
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
