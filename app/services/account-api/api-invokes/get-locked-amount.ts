import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetLockedAmount implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch withdraw balances
   */
  async invoke(params): Promise<DefaultResult> {
    const quesryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.LOCKED_AMOUNT}?${quesryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    const { data } = response
    const { transactions, balance } = data
    const result = { deposit: [] }
    if (transactions.length) {
      result.deposit = transactions.map((transaction, index) => {
        return {
          codeUsed: transaction.code_used,
          depositAmount: transaction.deposit_amount,
          realBal: transaction.real_bal_at_deposit,
          coinsEarned: transaction.coin_to_be_earn,
          date: transaction.date,
          id: index,
          lastDepositCoins: transaction.coin_made_since_last,
          remainingCoinsEarned: transaction.rem_coin_to_earn.toString(),
          amountWithdrawal: transaction.amount_eligable_for_withdrawal.toString(),
          amountBalance: transaction.amount_to_be_kept_as_bal,
        }
      })
    }

    return {
      ...result,
      totalCashBal: balance.total_cash,
      realCashBonus: balance.real_cash_bonus,
      lockedAmount: balance.locked,
      withdrawableAmount: balance.withdrawable.toString(),
    }
  }
}
