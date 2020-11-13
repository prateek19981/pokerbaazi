import * as React from 'react'
import { useCallback, useRef, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { StyleSheet, Text, View } from 'react-native'
import { PokerModalHandHistory } from '@screens'
import { Device } from '@utils'
import { colors } from '@theme'
import { Button } from 'react-native-elements'
import { useStores } from '@models'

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
    height: Device.screenHeight * 0.85,
    paddingHorizontal: 0,
    alignItems: 'center',
  },
})

storiesOf('Poker Story', module).add('Hand History', () => {
  const store = useStores()

  return (
    <Story>
      <UseCase text="Hand History" style={styles.UseCaseContainer}>
        <Button
          title={'Hand History'}
          containerStyle={styles.MarkupButton}
          onPress={() => {
            store.PokerTables.setShowHandHistory(true)
          }}
        />
      </UseCase>
      <PokerModalHandHistory />
    </Story>
  )
})
