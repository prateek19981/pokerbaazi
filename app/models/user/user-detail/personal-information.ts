import { types } from 'mobx-state-tree'

const PersonalInformation = types.model('PersonalInformation', {
  email: types.string,
  emailVerified: types.number,
  mobile: types.frozen(),
  firstName: types.string,
  lastName: types.string,
  gender: types.string,
  dateOfBirth: types.string,
  facebookId: types.string,
  googleId: types.string,
  docUpdatedDate: types.string,
})

export default PersonalInformation
