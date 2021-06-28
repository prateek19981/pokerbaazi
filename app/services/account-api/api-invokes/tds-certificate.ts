import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'

export class GetTdsCertificate implements BaseApiHandler {
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)

    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_TDS_CERTIFICATE}?${queryString}`, {
      baseURL: config.TDS_CERTIFICATE,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      return { kind, msg: [] }
    }
  }

  transformResponse = (res) => {
    const { response } = res
    const translatedData = { list: [] }

    if (!response) {
      return translatedData
    }

    translatedData.list = response.data.list || []

    return translatedData
  }
}
