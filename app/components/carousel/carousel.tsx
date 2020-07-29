import React, { PureComponent } from 'react'
import { Animated, Easing, View, } from 'react-native'
import get from 'lodash/get'
import { PanGestureHandler, State } from 'react-native-gesture-handler'
import { CarouselProps } from './carousel.props'

const isMoveEnd = (state) => (
  state !== State.ACTIVE && state !== State.BEGAN
)

// const isEventStarted = (state) => (
//   state === State.ACTIVE || state === State.BEGAN
// )

// const isEventEnd = (state) => (
//   state === State.END || state === State.FAILED || state === State.CANCELLED
// )

const {
  Value,
  event,
  multiply,
  add,
  diffClamp,
} = Animated

export class Carousel extends PureComponent<CarouselProps> {
  static defaultProps = {
    initialIndex: 0,
    autoplay: false,
    interval: 4000,
    loop: false
  }

  // actions
  isAnimationFinished: boolean
  isMoving: boolean
  // animated values
  onGestureEvent: any
  x: {
    offset: Animated.Value
    index: Animated.Value
  }

  translateX: Animated.AnimatedMultiplication
  animatedValue: Animated.AnimatedInterpolation
  data: any[]
  index: number
  // timers
  loopTimer: ReturnType<typeof setTimeout> | null
  autoPlayTimer: ReturnType<typeof setInterval> | null

  constructor(props) {
    super(props)
    const { itemWidth, initialIndex, loop, data } = props

    this.isAnimationFinished = true
    this.isMoving = false

    this.index = loop ? initialIndex + 2 : initialIndex
    this.data = this.getData(data)

    this.loopTimer = null
    this.autoPlayTimer = null

    this.x = {
      offset: new Value(0),
      index: new Value(this.index),
    }

    this.onGestureEvent = event(
      [{ nativeEvent: { translationX: this.x.offset } }],
      { useNativeDriver: true },
    )

    this.translateX = this.getTranslateX(this.data.length, itemWidth)

    this.animatedValue = this.translateX.interpolate({
      inputRange: [-itemWidth, 0],
      outputRange: [1, 0],
    })
  }

  componentDidMount() {
    this.runAutoPlay()
  }

  componentDidUpdate() {
    this.resetAutoPlay()
  }

  UNSAFE_componentWillUpdate(nextProps) {
    if (nextProps.data !== this.props.data) {
      this.data = this.getData(nextProps.data)
      this.translateX = this.getTranslateX(this.data.length, nextProps.itemWidth)
    }
  }

  resetAutoPlay() {
    this.stopAutoPlay()
    this.runAutoPlay()
  }

  stopAutoPlay() {
    clearInterval(this.autoPlayTimer)
    this.autoPlayTimer = null
  }

  runAutoPlay() {
    const { interval, autoplay } = this.props

    if (!this.autoPlayTimer && autoplay) {
      this.autoPlayTimer = setInterval(() => {
        const nextIndex = this.index + 1

        if (this.isAnimationFinished && !this.isMoving) {
          this.setIndex({ index: nextIndex, duration: 200 })
        }
      }, interval)
    }
  }

  componentWillUnmount() {
    clearTimeout(this.loopTimer)
    clearInterval(this.autoPlayTimer)
  }

  getData(data) {
    const { loop } = this.props
    let newData = data

    if (loop) {
      newData = [
        data[data.length - 2],
        data[data.length - 1],
        ...data,
        data[0],
        data[1],
      ]
    }

    return newData
  }

  getTranslateX(dataLength, itemWidth) {
    const max = (dataLength - 1) * -itemWidth
    const min = 0

    const value = add(
      multiply(this.x.index, -itemWidth),
      this.x.offset,
    )

    return value.interpolate({
      inputRange: [max - itemWidth, max, min, itemWidth],
      outputRange: [max - itemWidth / 3, max, min, itemWidth / 3],
      extrapolate: 'clamp'
    })
  }

  runLoop = () => {
    const { loop } = this.props

    if (loop) {
      const lastIndex = this.data.length - 1
      const diff = lastIndex - this.index

      if (this.index <= 1 || diff <= 1) {
        let nextIndex = -1

        if (this.index <= 1) {
          nextIndex = diff - 1
        } else if (diff <= 1) {
          nextIndex = diff + 1
        }

        if ((this.index <= 1 || diff <= 1) && nextIndex !== -1) {
          this.setIndex({ index: nextIndex, animated: false })
        }
      }
    }
  }

  runAnimation({ index, duration = 150 }) {
    this.isAnimationFinished = false

    Animated.parallel([
      Animated.timing(this.x.offset, {
        toValue: 0,
        duration,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(this.x.index, {
        toValue: index,
        duration,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      })
    ]).start(() => {
      this.isAnimationFinished = true
      this.runLoop()
    })
  }

  setIndex({ index, animated = true, ...rest }) {
    this.index = index
    this.resetAutoPlay()

    if (animated) {
      this.runAnimation({ index, ...rest })
    } else {
      this.x.index.setValue(index)
    }
  }

  onHandlerStateChange = (e) => {
    const velocityX = get(e, ['nativeEvent', 'velocityX'], 0)
    const translationX = get(e, ['nativeEvent', 'translationX'], 0)
    const state = get(e, ['nativeEvent', 'state'], State.UNDETERMINED)

    this.isMoving = true
    if (isMoveEnd(state)) {
      this.isMoving = false

      const { itemWidth } = this.props
      this.isMoving = false

      const nextIndex = translationX > 0 ? this.index - 1 : this.index + 1

      const canChangeIndex = nextIndex >= 0 && nextIndex <= this.data.length - 1
      const isXValueEnough = translationX > itemWidth / 2.5 || translationX < -itemWidth / 2.5
      const isFastGesture = Math.abs(velocityX) > 300

      if (canChangeIndex && (isXValueEnough || isFastGesture)) {
        this.setIndex({ index: nextIndex })
      } else {
        this.runAnimation({ index: this.index })
      }
    }
  }

  getStyle = () => {
    return {
      transform: [
        { translateX: this.translateX },
      ],
    }
  }

  render() {
    const {
      width,
      height,
      itemWidth,
      renderItem,
      renderPagination,
      containerStyle,
      data,
      loop,
    } = this.props

    return (
      <View style={{ width, height, overflow: 'hidden' }}>
        <PanGestureHandler
          activeOffsetX={[-10, 10]}
          activeOffsetY={[-1000000, 1000000]} // Number.POSITIVE_INFINITY
          onGestureEvent={this.onGestureEvent}
          onHandlerStateChange={this.onHandlerStateChange}
          maxPointers={1}
        >
          <Animated.View style={[{
            width: this.data.length * itemWidth,
            flexDirection: 'row',
          }, containerStyle, this.getStyle()]}>
            {this.data.map((item, index) => (
              <View
                key={index}
                style={{ width: itemWidth }}>
                {renderItem({
                  item,
                  animatedValue: this.animatedValue,
                  itemWidth,
                  height,
                  index
                })}
              </View>
            ))}
          </Animated.View>
        </PanGestureHandler>
        {!!renderPagination && renderPagination({
          data,
          animateValue: loop
            ? this.animatedValue.interpolate({
              inputRange: [2, data.length + 2],
              outputRange: [0, data.length],
              extrapolate: 'clamp'
            })
            : this.animatedValue,
          itemWidth,
          height,
        })}
      </View>
    )
  }
}
