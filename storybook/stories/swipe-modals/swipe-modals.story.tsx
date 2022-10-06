import React, { useCallback, useRef, useState } from 'react'
import { View } from 'react-native'

import { Button, SwipeModal } from '@components'

import { Story, UseCase } from '../../views'

import { styles } from './swipe-modals.story.styles'

export const SwipeModalsStory = () => {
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
      <UseCase text='Vertical Animated' style={styles.UseCaseContainer}>
        <Button
          title={'Vertical Animated'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleVertical(true)}
        />
      </UseCase>
      <UseCase text='Horizontal Animated' style={styles.UseCaseContainer}>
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
}
