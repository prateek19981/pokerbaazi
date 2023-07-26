import React, { Component } from 'react'
import { Text, Animated, View, StyleSheet } from 'react-native'
import PropTypes from 'prop-types'

// Will require changes eventually
export class Dots extends Component {
  static propTypes = {
    numberOfDots: PropTypes.number,
    animationDelay: PropTypes.number,
    minOpacity: PropTypes.number,
  }

  static defaultProps = {
    numberOfDots: 3,
    animationDelay: 300,
    minOpacity: 0,
    style: {
      color: '#aaa',
      fontSize: 10,
      backgroundColor: '#aaa',
      padding: 5,
      borderRadius: 10,
      marginHorizontal: 2
    },
  }

  constructor(props) {
    super(props)

    this._animation_state = {
      dot_opacities: this.initializeDots(),
      target_opacity: 1,
      should_animate: true,
    }
  }

  initializeDots() {
    const opacities = []

    for (let i = 0; i < this.props.numberOfDots; i++) {
      const dot = new Animated.Value(this.props.minOpacity)
      opacities.push(dot)
    }

    return opacities
  }

  componentDidMount() {
    this.animate_dots.bind(this)(0)
  }

  componentWillUnmount() {
    this._animation_state.should_animate = false
  }

  animate_dots(whichDot) {
    if (!this._animation_state.should_animate) return

    // swap fade direction when we hit end of list
    if (whichDot >= this._animation_state.dot_opacities.length) {
      whichDot = 0
      const min = this.props.minOpacity
      this._animation_state.target_opacity = this._animation_state.target_opacity === min ? 1 : min
    }

    const nextDot = whichDot + 1

    Animated.timing(this._animation_state.dot_opacities[whichDot], {
      toValue: this._animation_state.target_opacity,
      duration: this.props.animationDelay,
      useNativeDriver: true
    }).start(this.animate_dots.bind(this, nextDot))
  }

  render() {
    const dots = this._animation_state.dot_opacities.map((o, i) => (
      <Animated.View key={i} style={[this.props.style, { opacity: o }]}>
      </Animated.View>
    ))

    return <View style={styles.container}>{dots}</View>
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'flex-end'
  },
})
