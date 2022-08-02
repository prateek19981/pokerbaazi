import { trackCustomEventFirebase, trackEventCleverTap } from './track-events'

export const trackPokerSchoolEvent = (eventName, store, params:any = {}) => {
  trackEventCleverTap(eventName, store, params)
  trackCustomEventFirebase(eventName, store, params)
}
