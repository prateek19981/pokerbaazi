import * as React from 'react'
import { useCallback, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { StyleSheet, Text, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { SwipeModalReanimated } from '@components'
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
    width: 200,
    marginVertical: 5,
  },
})

storiesOf('Poker Story', module).add('Swipe Modal', () => {
  const [isVisibleHorizontal, setVisibleHorizontal] = useState(false)
  const [isVisibleVertical, setVisibleVertical] = useState(false)
  const toggleHorizontalModal = () => {
    setVisibleHorizontal(!isVisibleHorizontal)
  }
  const toggleVerticalModal = () => {
    setVisibleVertical(!isVisibleVertical)
  }

  return (
    <Story>
      <UseCase text="Swipe Modal" style={{ paddingHorizontal: 0, alignItems: 'center' }}>
        <Button
          title={'Show Vertical Modal'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleVertical(true)}
        />
        <Button
          title={'Show Horizontal Modal'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleHorizontal(true)}
        />

        <SwipeModalReanimated
          isVisible={isVisibleVertical}
          title={'Vertical Modal'}
          onBackdropPress={toggleVerticalModal}
          horizontal={false}
          onModalHide={() => setVisibleVertical(false)}
          animationOffset={500}
        >
          <View style={styles.Container} />
        </SwipeModalReanimated>

        <SwipeModalReanimated
          isVisible={isVisibleHorizontal}
          title={'Horizontal Modal'}
          onBackdropPress={toggleHorizontalModal}
          horizontal={true}
          onModalHide={() => setVisibleHorizontal(false)}
          animationOffset={100}
          showHeader={false}
        >
          <View style={styles.Container} />
        </SwipeModalReanimated>
      </UseCase>
    </Story>
  )
})
