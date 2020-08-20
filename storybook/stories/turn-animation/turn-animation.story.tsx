import * as React from 'react'
import { useState, useRef } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'
import Card from './components/card-turn'
import { CardType } from './components/card.props'
import { translateZ } from './components/animated'
import { StyleSheet, Animated, TouchableOpacity, View, ViewStyle, Easing } from 'react-native'
import { colors } from '../../../app/theme'

declare const module

const styles = StyleSheet.create({
})

const {
  divide,
  multiply,
} = Animated

export const CardsBet: React.FunctionComponent = () => {
  const turnValue = useRef(new Animated.Value(0)).current
  const scaleRatio = 1
  const scale = 1 // ratio
  const size = {
    width: 42 * scale,
    height: 62 * scale,
  }
  const perspective = 1000
  const distanceToTable = size.width * 4
  const marginX = 2 * scale
  const x = {
    initial: size.width / 2,
    firstCard: (size.width * 2.5 + marginX * 4),
  }
  const y = {
    initial: 280 * scale,
    opened: 200 * scale,
  }

  const getType = (index: number) => {
    const types = ['flop', 'flop', 'flop', 'turn', 'river']

    return types[index] ? types[index] : types[0]
  }

  const getOpacity = index => {
    const animatedValue = turnValue

    switch (index) {
      case 4:
      case 3:
        return animatedValue.interpolate({
          inputRange: [0, 0.4, 2, 3],
          outputRange: [0, 1, 1, 0],
        })
      case 1:
      case 0:
        return animatedValue.interpolate({
          inputRange: [0, 0.99, 1, 2, 3],
          outputRange: [0, 0, 1, 1, 0],
        })
      default:
        return animatedValue.interpolate({
          inputRange: [0, 0.4, 2, 3],
          outputRange: [0, 1, 1, 0],
        })
    }
  }

  const getScale = index => {
    const animatedValue = turnValue
    let inputRange = []

    switch (index) {
      case 4:
        inputRange = [0, 0.75, 1]
        break
      case 3:
        inputRange = [0, 0.75, 1]
        break
      case 2:
        inputRange = [0, 1.65, 2]
        break
      case 1:
        inputRange = [0, 1.325, 1.65]
        break
      default:
        inputRange = [0, 1, 1.325]
        break
    }

    return translateZ(
      perspective,
      multiply(
        distanceToTable,
        animatedValue.interpolate({
          inputRange,
          outputRange: [1, 1, 0],
          extrapolate: 'clamp',
        }),
      ),
    )
  }

  const getTranslateX = index => {
    const animatedValue = turnValue

    switch (index) {
      case 4:
      case 3:
        return animatedValue.interpolate({
          inputRange: [0, 0.65],
          outputRange: [x.initial, x.firstCard + (size.width + marginX) * index],
          extrapolate: 'clamp',
        })
      case 2:
        return animatedValue.interpolate({
          inputRange: [0, 0.65, 1, 1.325, 1.65],
          outputRange: [
            x.initial,
            x.firstCard,
            x.firstCard,
            x.firstCard + (size.width + marginX),
            x.firstCard + (size.width + marginX) * index,
          ],
          extrapolate: 'clamp',
        })
      case 1:
        return animatedValue.interpolate({
          inputRange: [0, 0.65, 1, 1.325],
          outputRange: [
            x.initial,
            x.firstCard,
            x.firstCard,
            x.firstCard + (size.width + marginX) * index,
          ],
          extrapolate: 'clamp',
        })
      default:
        return animatedValue.interpolate({
          inputRange: [0, 0.65],
          outputRange: [x.initial, x.firstCard],
          extrapolate: 'clamp',
        })
    }
  }

  const getTranslateY = index => {
    const animatedValue = turnValue

    switch (index) {
      case 4:
      case 3:
        return animatedValue.interpolate({
          inputRange: [0, 0.65],
          outputRange: [y.initial, y.opened],
          extrapolate: 'clamp',
        })
      default:
        return animatedValue.interpolate({
          inputRange: [0, 0.65],
          outputRange: [y.initial, y.opened],
          extrapolate: 'clamp',
        })
    }
  }

  const runAnimation = (value) => {
    Animated.timing(value, {
      toValue: 1,
      duration: 500,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(value, {
        toValue: 2,
        duration: 750,
        useNativeDriver: true,
      }).start()
    })
  }

  const renderCard = (card, index) => {
    const animatedValue = turnValue
    return (
      <View key={`index-${index}`}>
        <Card
          {...size}
          scaleRatio={scaleRatio}
          type={getType(index) as CardType}
          rank={card.value}
          suit={card.suit}
          perspective={perspective}
          translateZValue={distanceToTable}
          animatedValue={
            animatedValue.interpolate({
              inputRange: [1, 2],
              outputRange: [0, 1],
              extrapolate: 'clamp',
            }) as Animated.Value
          }
          style={{
            opacity: getOpacity(index),
            transform: [
              { translateX: getTranslateX(index) },
              { translateY: getTranslateY(index) },
              { scale: getScale(index) },
            ],
          }}
        />
      </View>
    )
  }

  return (
    <>
      {
        renderCard({ value: 'ACE', suit: 'CLUBS' }, 3)
      }
      <Story>
        <UseCase>
          <Button
            title="Run animation"
            onPress={() => runAnimation(turnValue)}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Reset animation"
            onPress={() => turnValue.setValue(0)}
            containerStyle={{ margin: 10 }}
          />
        </UseCase>
      </Story>

    </>
  )
}

storiesOf('Turn Animation', module)
  .add('Turn Animation', () => (<CardsBet/>))
