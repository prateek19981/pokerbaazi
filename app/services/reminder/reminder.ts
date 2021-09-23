import RNCalendarEvents from 'react-native-calendar-events'
import { Alert } from 'react-native'

export class Reminder {
  static _instance: Reminder

  static getInstance = () => {
    if (!Reminder._instance) {
      Reminder._instance = new Reminder()
    }
    return Reminder._instance
  }

  saveReminderEvent = (eventData) => {
    RNCalendarEvents.saveEvent(eventData.eventTitle, {
      startDate: new Date(eventData.eventDate).toISOString(),
      endDate: new Date(eventData.eventDate).toISOString(),
      alarms: [{
        date: new Date(eventData.eventDate).toISOString(),
      }],
    })
  }

  updateEvent = (eventData) => {
    RNCalendarEvents.saveEvent(eventData.eventTitle, {
      id: eventData.id,
      startDate: new Date(eventData.eventDate).toISOString(),
      endDate: new Date(eventData.eventDate).toISOString(),
      alarms: [{
        date: new Date(eventData.eventDate).toISOString(),
      }],
    })
  }

  setReminder = (eventData) => {
    RNCalendarEvents.requestPermissions().then(
      (result) => {
        if (result === 'authorized') {
          (eventData._isUpdate) ? this.saveReminderEvent(eventData) : this.updateEvent(eventData)
        } else {
          Alert.alert('App need permissions to access calender')
        }
      },
      (result) => {
        console.error(result)
      },
    )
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
