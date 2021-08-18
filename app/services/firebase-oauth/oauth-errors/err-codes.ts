/**
 * common error codes
 * Please do not change this file
 * This is replicated from backend server
 * */
import { Errs } from "./oauth-api-errors"

// SDK specific Errors
// from the namespace 1000
export const SDK_ERROR_CODE = 1000
export const SDK_API_VERSION_NOT_SUPPORTED = 1001
// when no error code is received from the server
export const SDK_API_UNKOWN_SERVER_ERROR = 1002

export const USER_NOT_FOUND: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 120
  },
  errMessage: {
    writable: false,
    value: `USER_NOT_FOUND`
  }
})

export const MULTIPLE_USER_FOUND: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 121
  },
  errMessage: {
    writable: false,
    value: `MULTIPLE_USER_FOUND`
  }
})

export const USER_ALREADY_EXIST: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 122
  },
  errMessage: {
    writable: false,
    value: `USER_ALREADY_EXIST`
  }
})

export const USER_FLOW_VALIDATION_FAILED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 123
  },
  errMessage: {
    writable: false,
    value: `USER_FLOW_VALIDATION_FAILED`
  }
})

export const PHONE_NOT_VERIFIED: Readonly<Errs> = {
  errMessage: "user's phone number is not verified, this flow requires user's phone number to be verified",
  errCode: 124
}

export const EMAIL_NOT_VERIFIED: Readonly<Errs> = {
  errMessage: "User's email is not verified , this flow requires email to be verified ",
  errCode: 125
}

export const MFA_REQUIRED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 100
  },
  errMessage: {
    writable: false,
    value: `User MFA Required`
  }
})

export const MFA_FAILED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 101
  },
  errMessage: {
    writable: false,
    value: `User MFA Failed`
  }
})

export const CUSTOM_OTP_ERROR: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 102
  },
  errMessage: {
    writable: false,
    value: `ERROR_SENDING_CUSTOM_OTP`
  }
})

export const FIREBASE_TOKEN_EXPIRED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 103
  },
  errMessage: {
    writable: false,
    value: `FIREBASE_TOKEN_EXPIRED`
  }
})

export const API_NOT_IMPLEMENTED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 50
  },
  errMessage: {
    writable: false,
    value: `API_NOT_IMPLEMENTED`
  }
})

/**
 * Generate the valid response
 * @param validationMessage
 * */
export const genContextParamValidationError: (validationMessage: string) => Errs = (validationMessage: string) => {
  return Object.defineProperties({}, {
    errCode: {
      writable: false,
      value: 4050
    },
    errMessage: {
      writable: false,
      value: validationMessage || "CONTEXTUAL_PARAM_VALIDATION_FAILED"
    }
  })
}

export const MFA_REQURED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 100
  },
  errMessage: {
    writable: false,
    value: `User MFA Required`
  }
})

export const INVALID_TYPE: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422017
  },
  errMessage: {
    writable: false,
    value: `The auth type field is required`
  }
})

export const INVALID_PARAMETER: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422000
  },
  errMessage: {
    writable: false,
    value: `Unprocessable Entity: Required Parameter(s) Missing`
  }
})

export const MOBILE_VALIDATION: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422001
  },
  errMessage: {
    writable: false,
    value: `Mobile validation error`
  }
})

export const EMAIL_VALIDATION: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422002
  },
  errMessage: {
    writable: false,
    value: `Please enter valid email address `
  }
})

export const USERNAME_VALIDATION: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422003
  },
  errMessage: {
    writable: false,
    value: `Username validation error`
  }
})

export const PASSWORD_VALIDATION: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422004
  },
  errMessage: {
    writable: false,
    value: `Password validation error`
  }
})

export const OTP_VALIDATION: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422006
  },
  errMessage: {
    writable: false,
    value: `OTP validation error`
  }
})

export const IP_BLOCKED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 450000
  },
  errMessage: {
    writable: false,
    value: `IP Blocked`
  }
})

export const IP_BLOCKED_MULTIPLE_ATTEMPTS: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 450001
  },
  errMessage: {
    writable: false,
    value: `Ip blocked due to multiple attempt`
  }
})

export const IP_BLOCKED_PERMANENTLY: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 450002
  },
  errMessage: {
    writable: false,
    value: `Ip blocked permanently `
  }
})

export const ACCOUNT_BLOCKED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 423001
  },
  errMessage: {
    writable: false,
    value: `Account blocked`
  }
})

export const DATA_BASE_CONNECTION: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 500001
  },
  errMessage: {
    writable: false,
    value: `Database connection error`
  }
})

export const SERVER_ERROR: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 500000
  },
  errMessage: {
    writable: false,
    value: `Internal server error`
  }
})

export const UNAUTHORIZED_ACCESS: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401000
  },
  errMessage: {
    writable: false,
    value: `Unauthorized to access`
  }
})

export const INVALID_CREDENTIALS: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401001
  },
  errMessage: {
    writable: false,
    value: `Invalid Credentials`
  }
})

export const INVALID_TOKEN: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401002
  },
  errMessage: {
    writable: false,
    value: `Invalid Token`
  }
})

export const TOKEN_EXPIRED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401003
  },
  errMessage: {
    writable: false,
    value: `Token expired`
  }
})

export const POKER_BREAK: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401004
  },
  errMessage: {
    writable: false,
    value: `Poker beak`
  }
})

export const TOKEN_NOT_ORIVIDED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401005
  },
  errMessage: {
    writable: false,
    value: `Token Not Provided`
  }
})

export const LOGIN_OTHER_DEVICE: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401007
  },
  errMessage: {
    writable: false,
    value: `Login in somewhere else`
  }
})

// Need confirm code
export const PASSWORD_EXPIRED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422089
  },
  errMessage: {
    writable: false,
    value: `Password Expired`
  }
})

export const INVALID_SIGNUP_CODE: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422005
  },
  errMessage: {
    writable: false,
    value: `Invalid signup bonus. Please try again`
  }
})

// The maximum campaign usage is met already.
export const PROMO_CODE_MAX_USE: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422006
  },
  errMessage: {
    writable: false,
    value: `The maximum campaign usage is met already.`
  }
})

export const ACCOUNT_INACTIVE: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 423002
  },
  errMessage: {
    writable: false,
    value: `Account inactive`
  }
})

// The code is not valid for you.

export const USER_SPECIFIC_CODE: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422007
  },
  errMessage: {
    writable: false,
    value: `The code is not valid for you.`
  }
})

export const MOBILE_ALREADY_VERIFIED: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 600001
  },
  errMessage: {
    writable: false,
    value: `Mobile No already verified`
  }
})

export const REFER_FROM_SAME_DEVICE: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422125,
  },
  errMessage: {
    writable: false,
    value: `Referral benefit can not be provided since referrer and referee are signing up from the same device.`,
  },
})

export const DEVICE_ALREADY_GOT_REFER_BENEFITS: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 422126,
  },
  errMessage: {
    writable: false,
    value: `Referral benefit will be provided only to the 1st account created in a device.`,
  },
})

export const DEVICE_FINGER_PRINT_BLOCK: Errs = Object.defineProperties({}, {
  errCode: {
    writable: false,
    value: 401009,
  },
  errMessage: {
    writable: false,
    value: `Only 2 signups allowed in a device every 24 hours`,
  },
})

export const ContextParamValidationError = 4050
