import * as React from 'react'
import { useCallback, useRef, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { StyleSheet, Text, View } from 'react-native'
import { PokerTableHandHistoryModal } from '@screens'
import { Device } from '@utils'
import { colors } from '@theme'
import { Button } from 'react-native-elements'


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
  const [isVisibleHandHistory, setVisibleHandHistory] = useState(false)

  const toggleHandHistoryModal = () => {
    setVisibleHandHistory(!isVisibleHandHistory)
  }

  return (
    <Story>
      <UseCase text="Hand History" style={styles.UseCaseContainer}>
        <Button
          title={'Hand History'}
          containerStyle={styles.MarkupButton}
          onPress={() => setVisibleHandHistory(true)}
        />
      </UseCase>

      <PokerTableHandHistoryModal
        isVisible={isVisibleHandHistory}
        onBackdropPress={toggleHandHistoryModal}
        onModalHide={() => setVisibleHandHistory(false)}
      >
        <View style={styles.Container} />
      </PokerTableHandHistoryModal>
    </Story>
  )
})
