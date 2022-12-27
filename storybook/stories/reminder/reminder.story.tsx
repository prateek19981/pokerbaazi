import React from 'react'
import { ScrollView } from 'react-native'

import { CustomButton, CustomText } from '@components'
import { Reminder } from '@services'

import { styles } from './reminder.styles'

export const ReminderStory = () => {

  const setReminder = () => {
    Reminder.getInstance().setReminder({ eventDate: 'Wed Sep 23 2021 06:30:00 GMT+0000 (Coordinated Universal Time)', eventTitle: 'Test Reminder', _isUpdate: false })
  }

  return (
    <ScrollView contentContainerStyle={styles.Container}>
      <CustomText style={styles.Header}>Reminder</CustomText>
      <CustomButton
        type={'solid'}
        title={'Set Reminder'}
        titleStyle={styles.ButtonTitle}
        onPress={setReminder}
        style={styles.Button}
      />
    </ScrollView>
  )
}
