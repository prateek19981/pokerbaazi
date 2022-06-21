import { config } from '@config'

import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'
import { API_PATH } from '../network/api-constants'

export class GetMyRewardsAddressList implements BaseApiHandler {

  /**
   * Function to invoke GET API to fetch ADDRESS status
   */
  async invoke() {
    const result = await ApiService.getInstance().get(API_PATH.MY_REWARDS_STORE_ADDRESS_LIST, {
      baseURL: config.REWARDS_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    let data = response.data.list || []
    data = data.map((item) => {
      return {
        addressId: item.address_id,
        addressLabel: item.address_label,
        addressLine1: item.address_line_1,
        addressLine2: item.address_line_2,
        city: item.city,
        fullName: item.full_name,
        isDefault: item.is_default,
        mobile: item.mobile,
        pinCode: item.pin_code,
        state: item.state,
      }
    })
    return { list: data }
  }

}
