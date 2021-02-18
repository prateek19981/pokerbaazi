/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

const removeHttp = (url) => {
  if (url.includes('http')) {
    const [http, domain] = url.split('//')
    return domain
  }
  return url
}

export class PostAddCash implements BaseApiHandler {
  /**
   * Function to invoke POST API to add cash
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.DEPOSIT_PAYMENT, payload, {
      transformResponse: this.transformResponse(payload)
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = (payload) => {
    return ({ response }) => {
      const { data } = response
      if (payload.gateway_code === 'juspay') {
        const {
          id,
          order_id: orderId,
          client_auth_token: clientAuthToken,
          client_token_expiry: clientTokenExpiry
        } = data

        return { id, orderId, clientAuthToken, clientTokenExpiry: +new Date(clientTokenExpiry) }
      } else {
        const {
          hash,
          key,
          txnid,
          amount,
          productinfo,
          email,
          ccname,
          surl,
          furl,
          udf1,
          udf2,
          first_name: firstname,
          last_name: lastname,
          mobile: phone,
          payment_method: pg,
          bank_code: bankcode,
          card_number: ccnum,
          expiry_month: ccexpmon,
          expiry_year: ccexpyr
        } = data

        const paymentParams = {
          hash,
          key,
          txnid,
          amount,
          productinfo,
          email,
          surl: removeHttp(surl),
          furl: removeHttp(furl),
          udf1,
          udf2,
          firstname,
          lastname,
          phone,
          pg,
          bankcode,
          ccname,
          ccnum,
          ccexpmon,
          ccexpyr,
          'service_provider': data.gateway_code,
          // Below data still need to fetch from server
          'deposit_code': "",
        }
        return { paymentParams, paymentUrl: data.redirect_url, gatewayCode: data.gateway_code }
      }
    }
  }
}
