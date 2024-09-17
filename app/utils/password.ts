import zxcvbn from 'zxcvbn'

/**
 * constant for calculating percentage
 */
export const PROGRESS_PERCENTAGE = 100 / 3

/**
 * Password strength type
 */
export enum PasswordStrengthType {
  GOOD = 'good',
  STRONG = 'strong',
  WEAK = 'weak',
}

/**
 * calculate the progress value and progress status
 * Scores:
 * 0: too guessable: risky password.(guesses < 10^3)
 * 1: very guessable: protection from throttled online attacks.(guesses < 10^6)
 * 2: somewhat guessable: protection from unthrottled online attacks.(guesses < 10^8)
 * 3: safely unguessable: moderate protection from offline slow-hash scenario.(guesses < 10^10)
 * 4: very unguessable: strong protection from offline slow-hash scenario.(guesses >= 10^10)
 */
export const getPasswordStrength = (password: string): { progressValue: number; status: PasswordStrengthType } => {
  const score = zxcvbn(password).score
  const result = {
    status: PasswordStrengthType.WEAK,
    progressValue: 0
  }
  if (password && score <= 1) {
    result.status = PasswordStrengthType.WEAK
    result.progressValue = PROGRESS_PERCENTAGE // *1
  } else if (score <= 3 && score > 1) {
    result.status = PasswordStrengthType.GOOD
    result.progressValue = PROGRESS_PERCENTAGE * 2
  } else if (score === 4) {
    result.status = PasswordStrengthType.STRONG
    result.progressValue = PROGRESS_PERCENTAGE * 3
  }
  return result
}

/**
 * regex expression for checking the password:
 * Minimum eight .{8,}
 */
const MAX_CHAR_LENGTH_REGEX = /.{8,}/

/**
 * regex expression for checking the password:
 * At least one lower case English letter,
 */
const AT_LEAST_ONE_LOWERCASE_REGEX = /[a-z]/

/**
 * regex expression for checking the password:
 * At least one digit,
 */
const AT_LEAST_ONE_NUMBER_REGEX = /[0-9]/

/**
 * regex expression for checking the password:
 * At least one special character,
 */
const AT_LEAST_ONE_SYMBOL_REGEX = /[!@#$%^&*]/

/**
 * regex expression for checking the password:
 * At least one upper case English letter,
 */
const AT_LEAST_ONE_UPPERCASE_REGEX = /[A-Z]/

/**
 * password validation rules
 */
export const PasswordValidationRules = [
  {
    symbol: '8-16',
    header: 'Characters',
    regexType: MAX_CHAR_LENGTH_REGEX,
    flag: false
  },
  {
    symbol: 'A',
    header: 'Uppercase',
    regexType: AT_LEAST_ONE_UPPERCASE_REGEX,
    flag: false
  },
  {
    symbol: 'a',
    header: 'Lowercase',
    regexType: AT_LEAST_ONE_LOWERCASE_REGEX,
    flag: false
  },
  {
    symbol: '0-9',
    header: 'Numbers',
    regexType: AT_LEAST_ONE_NUMBER_REGEX,
    flag: false
  },
  {
    symbol: '!*#',
    header: 'Special',
    regexType: AT_LEAST_ONE_SYMBOL_REGEX,
    flag: false
  }
]
