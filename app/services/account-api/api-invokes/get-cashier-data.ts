import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getAvatarIcon } from '@utils'

export class GetCashierData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch cashier screen related data
   */
  async invoke(params): Promise<DefaultResult> {
    const queryString = params.map((key) => {
      return `'${key}'`
    })
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_CASHIER_DATA}?info_params=[${queryString}]`,
      {
        transformResponse: this.transformResponse
      }
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = (result) => {
    const { personal_info: personalInfo, password, kyc } = result?.response?.data || {}
    let personalInformation = null
    if (personalInfo) {
      const {
        first_name: firstName,
        last_name: lastName,
        email,
        gender,
        dob,
        mobile,
        email_verify: emailVerify,
        fb_id: facebookId,
        g_id: googleId,
        document_updated_date: docUpdatedDate,
        avatar_img: avatarImg
      } = personalInfo
      personalInformation = {
        email,
        emailVerified: emailVerify || 0,
        mobile,
        gender,
        dateOfBirth: dob,
        firstName,
        lastName,
        facebookId: facebookId || '',
        googleId: googleId || '',
        docUpdatedDate,
        avatarImg: getAvatarIcon(avatarImg)
      }
    }

    return { personalInformation, password, kyc }
  }
}
