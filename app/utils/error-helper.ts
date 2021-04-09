import Device from './device'
import * as Sentry from "@sentry/react-native"

const Messages = {
  "100": {
    "message": "User MFA Required"
  },
  "101": {
    "message": "Please enter a valid OTP"
  },
  "102": {
    "message": "Error sending custom OTP"
  },
  "103": {
    "message": "Firebase token expired"
  },
  "120": {
    "message": "User not found"
  },
  "121": {
    "message": "Multiple users found"
  },
  "122": {
    "message": "User already exists"
  },
  "50": {
    "message": "API not implemented"
  },
  "401001": {
    "message": "Invalid Credentials"
  },
  "422002": {
    "message": "Please enter valid email address"
  },
  "45444": {
    "message": "Unable to process your request, Please try again after some time"
  },
  "124": {
    "message": "Phone number is not verified, Please verify once."
  }
}

export function getMessage(apiError): string {
  if (!Device.isDebug) Sentry.captureMessage(JSON.stringify(apiError))

  if (apiError?.errCode && Messages[apiError.errCode]) {
    // Show custom message if available
    return Messages[apiError.errCode].message
  } else if (apiError?.errMessage) {
    // Show error message from server
    return apiError?.errMessage
  } else if (apiError && 'name' in apiError && apiError.name === 'AjaxTimeoutError') {
    return 'Network Error'
  } else
    return 'Server error'

}
