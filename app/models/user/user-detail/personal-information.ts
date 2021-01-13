import { types } from 'mobx-state-tree'

const PersonalInformation = types.model('PersonalInformation', {
  email: types.string,
  emailVerified: types.number,
  mobile: types.number,
  firstName: types.maybeNull(types.string),
  lastName: types.maybeNull(types.string),
  gender: types.maybeNull(types.string),
  dateOfBirth: types.string,
  facebookId: types.maybeNull(types.string),
  googleId: types.maybeNull(types.string),
  docUpdatedDate: types.string,
})

export default PersonalInformation
