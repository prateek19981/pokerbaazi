import RNCalendarEvents from 'react-native-calendar-events'
import { Alert, AsyncStorage } from 'react-native'
import { isEmpty, Storage } from '@utils'
import { DIALOG_STATE } from '@constants'

export class Reminder {
  static _instance: Reminder

  static getInstance = () => {
    if (!Reminder._instance) {
      Reminder._instance = new Reminder()
    }
    return Reminder._instance
  }

  saveReminderEvent = async (eventData) => {
    const eventStreamId = await Storage.loadString('eventStreamId', false)
    let eventId, result
    if (!isEmpty(eventStreamId)) {
      const currentEventObj = JSON.parse(eventStreamId).find(eventObj => eventObj.streamId === eventData.streamId)
      eventId = await RNCalendarEvents.findEventById(currentEventObj.eventId)
    }
    if (isEmpty(eventId)) {
      try {
        result = await RNCalendarEvents.saveEvent(eventData.eventTitle, {
          startDate: new Date(eventData.eventDate).toISOString(),
          endDate: new Date(eventData.eventDate).toISOString(),
          alarms: [{
            date: new Date(eventData.eventDate).toISOString(),
          }],
        })
      } catch (error) {
        return DIALOG_STATE.FAILURE
      }
      const obj = [{ streamId: eventData.streamId, eventId: result }]
      await Storage.saveString('eventStreamId', JSON.stringify(obj), false)
      return DIALOG_STATE.SUCCESS
    }
    return DIALOG_STATE.NONE
  }

  updateEvent = async (eventData) => {
    RNCalendarEvents.saveEvent(eventData.eventTitle, {
      id: eventData.id,
      startDate: new Date(eventData.eventDate).toISOString(),
      endDate: new Date(eventData.eventDate).toISOString(),
      alarms: [{
        date: new Date(eventData.eventDate).toISOString(),
      }],
    })
  }

  setReminder = async (eventData) => {
    let reminderResponse
    const setReminderResult = await RNCalendarEvents.requestPermissions()
    if (setReminderResult === 'authorized') {
      reminderResponse = await this.saveReminderEvent(eventData)
    }
    // need to refactor the bellow commented code
    //   .then(
    //   (result) => {
    //     if (result === 'authorized') {
    //       console.log('111111')
    //       reminderResponse = (eventData._isUpdate) ? this.saveReminderEvent(eventData) : this.updateEvent(eventData)
    //     } else {
    //       Alert.alert('App need permissions to access calender')
    //     }
    //   },
    //   (result) => {
    //     console.error(result)
    //   },
    // )
    return reminderResponse
  }

  checkAccess = (eventData) => {
    RNCalendarEvents.checkPermissions().then(
      (result) => {
        if (result === 'authorized') {
          this.saveReminderEvent(eventData)
        } else {
          this.setReminder(eventData)
        }
      },
      (result) => {
        console.error(result)
      },
    )
  }
}
