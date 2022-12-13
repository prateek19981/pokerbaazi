import React, { useCallback, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomButton, SwipeModal } from '@components'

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

  const NonScrollableChildren = () => {
    return (
      <View style={styles.Container}>
        <UseCase text="Vertical Animated" style={styles.UseCaseContainer}>
          <CustomButton
            type={'solid'}
            title={'Vertical Animated'}
            style={styles.Button}
            titleStyle={styles.Title}
            onPress={() => setVisibleVertical(true)}
          />
        </UseCase>
        <UseCase text="Horizontal Animated" style={styles.UseCaseContainer}>
          <CustomButton
            type={'solid'}
            title={'Horizontal Animated'}
            style={styles.Button}
            titleStyle={styles.Title}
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
        >
          <View style={styles.SwipeContainer} />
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
          <View style={styles.SwipeContainer} />
        </SwipeModal>
      </View>
    )
  }
  return <Story renderNonScrollableChildren={NonScrollableChildren} />
}
