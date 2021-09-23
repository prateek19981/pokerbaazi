import React, { useRef, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { Button } from '@components'
import { Device, AudioRecorderPlayer } from '@utils'
import * as RNFS from 'react-native-fs'
import { storiesOf } from '@storybook/react-native'
import { styles } from './reminder.styles'
import { Buffer } from 'buffer'
import { Reminder } from '@services'

storiesOf('Reminder', module).add('Reminder', () => {

  const setReminder = async() => {
    Reminder.getInstance().setReminder({ eventDate: 'Wed Sep 23 2021 06:30:00 GMT+0000 (Coordinated Universal Time)', eventTitle: "Test Reminder", _isUpdate: false })
  }

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <Text style={styles.Header}>Reminder</Text>
      <View style={styles.Row}>
        <Button
          title={'Set Reminder'}
          titleStyle={styles.TableButtonTitle}
          onPress={() => setReminder()}
          buttonStyle={styles.Button}
          containerStyle={styles.RecordButtonContainer}
        />
      </View>
    </ScrollView>
  )
})
