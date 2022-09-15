import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class PostClaimTargetMilestone implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().post(`${API_PATH.CLAIM_TARGET_MILESTONE}?${queryString}`,{})
    const { data = {}, kind = '' } = result
    return { kind: 'ok', msg: data }
  }
}
