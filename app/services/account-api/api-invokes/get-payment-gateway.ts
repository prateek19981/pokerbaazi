import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
const PaymentModes = { NONE: "None" }

export class GetPaymentGateway implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch payment gateway data
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_PAYMENT_GATEWAY}`,
      config.ACCOUNT_API,
      this.transformResponse,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data = {} } = response
    const { list: paymentModesList = {}, bank = {}, saved_list: savedList = {}, wallets = { list: [] } } = data
    const paymentModeKeys = Object.keys(paymentModesList)
    const paymentModes = paymentModeKeys.map((id) => {
      const mode = paymentModesList[id]
      const { code = PaymentModes.NONE, name = '', logo = '' } = mode
      return code
    })

    const bankList = []
    const { list: bankListData = [], last_used: lastUsedOption = '' } = bank
    bankListData.forEach((bank) => {
      const { name: label = '', code: value = '' } = bank
      bankList.push({ label, value })
    })

    const lastUsed =
      lastUsedOption.length > 0
        ? bankList.find((item) => item.value === lastUsedOption)
        : { label: '', value: '' }
    const bankStore = { bankList, lastUsed }

    const { cards = [], upis = [] } = savedList
    const cardList = []
    cards.forEach((card) => {
      const {
        payment_option_id: paymentOptionId = '',
        card_no: cardNo = '',
        name = '',
        expiry: expiryDate = '',
      } = card
      const cardDetails = {
        paymentOptionId: String(paymentOptionId),
        cardNo,
        name,
        expiryDate,
        cvv: '',
      }
      cardList.push(cardDetails)
    })
    const UPIList = []
    upis.forEach((upi) => {
      const { payment_option_id: paymentOptionId = '', id = '', provider = '' } = upi
      UPIList.push({ paymentOptionId: String(paymentOptionId), id, provider })
    })

    return { paymentModes, bankStore, cardList, UPIList, walletList: wallets.list }
  }
}
