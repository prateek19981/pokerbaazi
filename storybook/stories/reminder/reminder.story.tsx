import React from 'react'
import { ScrollView, Text, View } from 'react-native'

import { Button } from '@components'
import { Reminder } from '@services'

import { styles } from './reminder.styles'

export const ReminderStory = () => {

  const setReminder = () => {
    Reminder.getInstance().setReminder({ eventDate: 'Wed Sep 23 2021 06:30:00 GMT+0000 (Coordinated Universal Time)', eventTitle: "Test Reminder", _isUpdate: false })
  }

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <Text style={styles.Header}>Reminder</Text>
      <View style={styles.Row}>
        <Button
          title={'Set Reminder'}
          titleStyle={styles.TableButtonTitle}
          onPress={setReminder}
          buttonStyle={styles.Button}
          containerStyle={styles.RecordButtonContainer}
        />
      </View>
    </ScrollView>
  )
}
