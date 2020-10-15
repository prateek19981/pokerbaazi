import * as React from 'react'
import { useCallback, useRef, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { StyleSheet, Text, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { SwipeModalReanimated, SwipeModal } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'
import { Button } from 'react-native-elements'

const { interpolate, Extrapolate } = Animated

declare const module

const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.green8B,
    height: 200,
  },
  MarkupButton: {
    width: 250,
  },
  UseCaseContainer: {
    paddingHorizontal: 0,
    alignItems: 'center',
  },
})

storiesOf('Poker Story', module).add('Swipe Modals', () => {
  const [isVisibleHorizontal, setVisibleHorizontal] = useState(false)
  const [isVisibleVertical, setVisibleVertical] = useState(false)
  const [isVisibleHorizontalReanimated, setVisibleHorizontalReanimated] = useState(false)
  const [isVisibleVerticalReanimated, setVisibleVerticalReanimated] = useState(false)

  const toggleHorizontalModal = () => {
    setVisibleHorizontal(!isVisibleHorizontal)
  }
  const toggleVerticalModal = useCallback(() => {
    setVisibleVertical(!isVisibleVertical)
  }, [isVisibleVertical])
  const toggleHorizontalReanimatedModal = () => {
    setVisibleHorizontalReanimated(!isVisibleHorizontalReanimated)
  }
  const toggleVerticalReanimatedModal = () => {
    setVisibleVerticalReanimated(!isVisibleVerticalReanimated)
  }

  const onVerticalModalHide = useRef(() => {
    setVisibleVertical(false)
  }).current

  return (
    <Story>
      <UseCase text="Vertical Animated" style={styles.UseCaseContainer}>
        <Button
          title={'Vertical Animated'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleVertical(true)}
        />
      </UseCase>
      <UseCase text="Horizontal Animated" style={styles.UseCaseContainer}>
        <Button
          title={'Horizontal Animated'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleHorizontal(true)}
        />
      </UseCase>
      <UseCase text="Vertical Reanimated" style={styles.UseCaseContainer}>
        <Button
          title={'Vertical Reanimated'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleVerticalReanimated(true)}
        />
      </UseCase>
      <UseCase text="Horizontal Reanimated" style={styles.UseCaseContainer}>
        <Button
          title={'Horizontal Reanimated'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleHorizontalReanimated(true)}
        />
      </UseCase>
      <SwipeModal
        isVisible={isVisibleVertical}
        title={'Vertical Animated'}
        onBackdropPress={toggleVerticalModal}
        horizontal={false}
        slideDirection={'bottom'}
        onModalHide={onVerticalModalHide}
        animationOffset={200}
        inOutAnimation={'spring'}
      >
        <View style={styles.Container} />
      </SwipeModal>

      <SwipeModal
        isVisible={isVisibleHorizontal}
        title={'Horizontal Animated'}
        onBackdropPress={toggleHorizontalModal}
        horizontal={true}
        slideDirection={'left'}
        onModalHide={() => setVisibleHorizontal(false)}
        animationOffset={100}
        showHeader={false}
      >
        <View style={styles.Container} />
      </SwipeModal>

      <SwipeModalReanimated
        isVisible={isVisibleVerticalReanimated}
        title={'Vertical Reanimated'}
        onBackdropPress={toggleVerticalReanimatedModal}
        horizontal={false}
        onModalHide={() => setVisibleVerticalReanimated(false)}
        animationOffset={500}
      >
        <View style={styles.Container} />
      </SwipeModalReanimated>

      <SwipeModalReanimated
        isVisible={isVisibleHorizontalReanimated}
        title={'Horizontal Reanimated'}
        onBackdropPress={toggleHorizontalReanimatedModal}
        horizontal={true}
        onModalHide={() => setVisibleHorizontalReanimated(false)}
        animationOffset={100}
        showHeader={false}
      >
        <View style={styles.Container} />
      </SwipeModalReanimated>
    </Story>
  )
})
