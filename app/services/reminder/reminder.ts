import RNCalendarEvents from 'react-native-calendar-events'
import { Platform } from 'react-native'

import { DATE_FORMAT, getDuration, isEmpty, Storage, subtractFromDate, TIME_HANDS } from '@utils'
import { DIALOG_STATE } from '@constants'
import { Logger } from '@baazi-games/rn-services-logger'
import { Device } from '@baazi-games/rn-utils-device'

export class Reminder {
  static _instance: Reminder

  static getInstance = () => {
    if (!Reminder._instance) {
      Reminder._instance = new Reminder()
    }
    return Reminder._instance
  }

  saveReminderEvent = async (eventData) => {
    const eventStreamId = await Storage.loadString('eventStreamId' + eventData.streamId)
    let eventId, result
    if (eventStreamId?.length > 0) {
      const currentEventObj = JSON.parse(eventStreamId).find(eventObj => eventObj.streamId === eventData.streamId) || {}
      try {
        eventId = await RNCalendarEvents.findEventById(currentEventObj.eventId)
      } catch (e) {
        return DIALOG_STATE.FAILURE
      }
    }
    const calendars = await RNCalendarEvents.findCalendars()
    const calendar = calendars.find(cal => (cal.allowsModifications && cal.isPrimary))
    if (!calendar) {
      /*
      * used for the case having no calender access or no calender available reminderCantBeSetDueToCalenderNotFound
       */
      return DIALOG_STATE.UPDATED
    }
    if (isEmpty(eventId)) {
      try {
        result = await RNCalendarEvents.saveEvent(eventData.eventTitle, {
          startDate: new Date(eventData.eventDate).toISOString(),
          endDate: new Date(eventData.eventDate).toISOString(),
          calendarId: calendar.id,
          alarms: [{
            date: Device.isIOS
              ? subtractFromDate(eventData.eventDate, 10, TIME_HANDS.MINUTES, DATE_FORMAT.YYYY_MM_DD_T_HH_mm_ss_sssZ, true)
              : getDuration(10, TIME_HANDS.MINUTES, TIME_HANDS.MINUTES),
          }],
        })
      } catch (error) {
        return DIALOG_STATE.FAILURE
      }
      const obj = [{ streamId: eventData.streamId, eventId: result }]
      await Storage.saveString('eventStreamId' + eventData.streamId, JSON.stringify(obj))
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
    } else {
      /*
      * used for the case having no calender access or no calender available reminderCantBeSetDueToUnauthorisedCalender
       */
      return DIALOG_STATE.REQUESTED
    }
    // need to refactor the bellow commented code
    //   .then(
    //   (result) => {
    //     if (result === 'authorized') {
    //       reminderResponse = (eventData._isUpdate) ? this.saveReminderEvent(eventData) : this.updateEvent(eventData)
    //     } else {
    //       Alert.alert('App need permissions to access calender')
    //     }
    //   },
    //   (result) => {
    //     Logger.error(result)
    //   },
    // )
    return reminderResponse
  }

  getSavedCalenderEvent = async (eventData) => {
    const eventStreamId = await Storage.loadString('eventStreamId' + eventData.streamId)
    let eventId
    if (eventStreamId?.length > 0) {
      try {
        const currentEventObj = JSON.parse(eventStreamId).find(eventObj => eventObj.streamId === eventData.streamId)
        eventId = await RNCalendarEvents.findEventById(currentEventObj.eventId)
      } catch (e) {
        return !!eventId
      }
    }
    return !!eventId
  }

  checkIfEventExists = async (eventData) => {
    let reminderResponse: boolean
    const setReminderResult = await RNCalendarEvents.requestPermissions()
    if (setReminderResult === 'authorized') {
      reminderResponse = await this.getSavedCalenderEvent(eventData)
    } else {
      return false
    }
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
        Logger.error(result)
      },
    )
  }
}
