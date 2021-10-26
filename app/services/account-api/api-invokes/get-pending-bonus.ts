import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetPendingBonus implements BaseApiHandler {

  transformResponse = (result) => {
    const { list, state_data: stateData } = result?.response?.data || {}

    let showBonusModal = false
    let signUpBonusAmount = 0
    let signUpBonusType = ''
    let totalBonusAmount = 0

    const pendingBonuses = list?.map((bonusItem) => {

      if (bonusItem.bonus_type === 'signup' && bonusItem.benefits && bonusItem.benefits.amount > 0) {
        showBonusModal = !!bonusItem.days_left
        signUpBonusAmount = bonusItem.benefits.amount || 0
        signUpBonusType = bonusItem.benefits.balance_type || ''
      }

      totalBonusAmount += bonusItem.benefits.amount || 0

      return {
        id: bonusItem.txn_id,
        bonusType: bonusItem.bonus_type || '',
        codeUsed: bonusItem.code_used || '',
        amount: (bonusItem.benefits && bonusItem.benefits.amount) || 0,
        amountType: (bonusItem.benefits && bonusItem.benefits.balance_type) || '',
        expiryDays: bonusItem.days_left || 0,
        tourneyBonuses: bonusItem?.benefits?.tournaments?.map((tourney) => ({
          tourneyName: tourney.tournament_name,
          tourneyStartDate: tourney.expiry_date
        })) || [],
        releaseDocument: bonusItem.release_document || '',
        aadharDigilockerUrl: bonusItem.digilocker_url || '',
        releaseMessage: bonusItem.release_message || '',
        digiLockerUrlError: bonusItem?.digilocker_url_error || ''
      }
    })
    return { pendingBonuses, showBonusModal, signUpBonusAmount, signUpBonusType, totalBonusAmount, userSelectedState: stateData?.state_name || '' }
  }

  /**
   * Function to invoke PUT account-api-invokes to put practice chips
   */
  async invoke(payload): Promise<APIResult> {
    const queryParams = getQueryString(payload)
    const result = await ApiService.getInstance().get(
      `${API_PATH.PENDING_BONUS}?${queryParams}`, { transformResponse: this.transformResponse })
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
