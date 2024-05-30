const Messages = {
  '100': {
    'message': 'Two factor authentication required'
  },
  '101': {
    'message': 'Please enter a valid OTP'
  },
  '102': {
    'message': 'There was an error in sending OTP. Please try again or contact support'
  },
  '103': {
    'message': 'Session expired. Please login again'
  },
  '120': {
    'message': 'We could not find any details for this account. Please try again'
  },
  '121': {
    'message': 'There seems to be multiple accounts with these details. Please contact support'
  },
  '122': {
    'message': 'These details are already in use. Either choose different information or try to log-in'
  },
  '50': {
    'message': 'There seems to be a technical glitch. Please try again after sometime or contact support'
  },
  '401001': {
    'message': 'Invalid credentials'
  },
  '422002': {
    'message': 'Please enter a valid email address'
  },
  '45444': {
    'message': 'Unable to process your request. Please try again after some time'
  },
  '124': {
    'message': 'Seems like your phone number is not verified yet. Kindly authenticate your phone number'
  },
  '422006': {
    'message': 'You have entered a wrong OTP'
  },
  '422125': {
    message: 'Referral benefit can not be provided since referrer and referee are signing up from the same device',
  },
  '422126': {
    message: 'Referral bonus is already availed on this device',
  },
  // '401009': {
  //   message: 'Only 2 signups allowed in a device every week',
  // },
  '422005': {
    message: 'Invalid signup bonus. Please try again',
  },
}

export enum FBSDKGraphRequestError {
  HTTPStatusCodeKey = "com.facebook.sdk:FBSDKGraphRequestErrorHTTPStatusCodeKey",
  GraphErrorCodeKey = "com.facebook.sdk:FBSDKGraphRequestErrorGraphErrorCodeKey"
}

export enum FacebookSdkErrorCodes {
  httpStatusErrorCode = 400,
  graphErrorCode = 190
}

export function getMessage(apiError): string {
  if (apiError?.errCode && Messages[apiError.errCode]) {
    // Show custom message if available
    return Messages[apiError.errCode].message
  } else if (apiError?.errMessage) {
    // Show error message from server
    return apiError?.errMessage
  } else if (apiError && 'name' in apiError && apiError.name === 'AjaxTimeoutError') {
    console.log("ERRORRR NET", apiError)
    return 'Network Error. Please try again'
  } else
    return 'Something went wrong. Please try again'

}
