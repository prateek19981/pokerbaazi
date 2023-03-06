/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
import { config } from '@config'
import { API_PATH } from '../network/api-constants'
import { Device, getAppInstanceId } from '@utils'
import { PaymentModes } from '@constants'

export class PostAddCash implements BaseApiHandler {
  /**
   * Function to invoke POST API to add cash
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.DEPOSIT_PAYMENT, { ...payload, app_instance_id: await getAppInstanceId(), app_type: Device.appType }, {
      baseURL: config.TRANSACTION_API,
      transformResponse: this.transformResponse(payload)
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = (payload) => {
    return ({ response }) => {
      const { data } = response
      if (payload.gateway_code === PaymentModes.JUSPAY) {
        const {
          id,
          order_id: orderId,
          client_auth_token: clientAuthToken,
          client_token_expiry: clientTokenExpiry
        } = data

        return { id, orderId, clientAuthToken, clientTokenExpiry: +new Date(clientTokenExpiry) }
      } else if (payload.gateway_code === PaymentModes.RAZORPAY) {
        return {
          orderId: data?.order_id,
          txnId: data?.txnid,
          amount: data?.amount_in_paise,
          customerDetails: {
            email: data?.email,
            mobile: data?.mobile
          }
        }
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
          curl,
          udf1,
          udf2,
          udf3,
          vpa,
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
          surl,
          furl,
          curl,
          udf1,
          udf2,
          udf3,
          firstname,
          lastname,
          phone,
          pg,
          bankcode,
        }

        if (payload.payment_method === 'card') {
          paymentParams['ccname'] = ccname
          paymentParams['ccnum'] = ccnum
          paymentParams['ccexpmon'] = ccexpmon
          paymentParams['ccexpyr'] = ccexpyr
        } else if (payload.payment_method === 'upi') {
          paymentParams['vpa'] = vpa
        }

        return { paymentParams, paymentUrl: data.redirect_url, gatewayCode: data.gateway_code }
      }
    }
  }
}
