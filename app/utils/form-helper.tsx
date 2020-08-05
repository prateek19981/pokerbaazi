import validate from 'validate.js'

let Error = {}
export default class FormHelper {
  validationRules: any

  values: any

  constructor(validationRules = {}, values) {
    this.validationRules = validationRules
    this.values = values
  }

  validateForm() {
    return new Promise((resolve, reject) => {
      const validation = this.validation()
      if (validation === undefined) {
        resolve({ status: 200 })
      } else {
        Error = validation
        reject(Error)
      }
    })
  }

  validation() {
    return validate(this.values, this.validationRules)
  }

  startLoading() {
    return true
  }

  stopLoading() {
    return false
  }

  showErrors(ref) {
    for (const [key, value] of Object.entries(Error)) {
      if (ref === key) {
        return value
      }
    }
  }

  errorFromServer(error) {
    // console.log('error.Error: ', Object.entries(error.Error))
    if (error.Error) {
      for (const [key, value] of Object.entries(error.Error)) {
        Error[key] = value
      }
    }
  }
}
