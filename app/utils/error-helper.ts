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
  }
}

export function getMessage(errCode: number): string {
  return Messages[errCode].message
}
