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
    const msg = { tdsList: [] }

    if (res?.response?.data?.list?.length) {
      res.response.data.list.forEach(tdsItem => {
        msg.tdsList.push({
          financialYear: tdsItem.financial_year,
          quarter: parseInt(tdsItem.quarter.replace('Q', '')),
          tdsUri: tdsItem.doc_uri,
        })
      })
    }
    msg.tdsList.sort((item1, item2) => item1.quarter - item2.quarter)
    return msg
  }
}
