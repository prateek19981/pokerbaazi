import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'
import { config } from '@config'
import { API_PATH } from '../network/api-constants'
const PaymentModes = { NONE: "None" }

export class GetPaymentGateway implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch payment gateway data
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_PAYMENT_GATEWAY, {
      baseURL: config.TRANSACTION_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data = {} } = response
    console.log('---getPaymentGatewayResponse DATA--', data)
    const {
      list: paymentModesList = {},
      bank = {},
      saved_list: savedList = {},
      wallets = { list: [] },
      upi = {},
      cards: cardIcons
    } = data

    const walletsList = (wallets.list || []).map((wallet) => ({
      code: wallet.code,
      logo: wallet.logo,
      name: wallet.name,
      transactionSuccessRate: wallet.transaction_success_rate
    }))

    const cardIconList = cardIcons?.list || []
    const paymentModeKeys = Object.keys(paymentModesList)
    const paymentModes = paymentModeKeys.map((id) => {
      const mode = paymentModesList[id]
      return mode?.code || PaymentModes.NONE
    })

    const bankList = []
    const { list: bankListData = [], last_used: lastUsedOption = '' } = bank
    bankListData.forEach((bank) => {
      const { name: label = '', code: value = '', transaction_success_rate: transactionSuccessRate } = bank
      bankList.push({ label, value, transactionSuccessRate })
    })

    const lastUsed =
      lastUsedOption.length > 0
        ? bankList.find((item) => item.value === lastUsedOption)
        : { label: '', value: '' }
    const bankStore = { bankList, lastUsed }

    const { cards = [] } = savedList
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

    return { paymentModes, bankStore, cardList, UpiList: upi?.list || [], walletList: walletsList, cardIconList }
  }
}
