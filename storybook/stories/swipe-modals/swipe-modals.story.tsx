import * as React from 'react'
import { useCallback, useRef, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { StyleSheet, View } from 'react-native'
import { SwipeModal, Button } from '@components'
import { colors } from '@theme'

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

  const toggleHorizontalModal = () => {
    setVisibleHorizontal(!isVisibleHorizontal)
  }
  const toggleVerticalModal = useCallback(() => {
    setVisibleVertical(!isVisibleVertical)
  }, [isVisibleVertical])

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
      <SwipeModal
        isVisible={isVisibleVertical}
        title={'Vertical Animated'}
        onBackdropPress={toggleVerticalModal}
        slideDirection={'bottom'}
        onModalHide={onVerticalModalHide}
        animationOffset={0}
        inOutAnimation={'fade'}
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
        animationOffset={-200}
        showHeader={false}
      >
        <View style={styles.Container} />
      </SwipeModal>

    </Story>
  )
})
