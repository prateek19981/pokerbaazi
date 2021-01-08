import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetWithdrawableBalance implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch withdraw balances
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_WITHDRAWABLE_BREAKUP}`,
      config.ACCOUNT_API,
      this.transformResponse,
    )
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
          taxExemption: transaction.tax_exempt,
          totalDeposits: transaction.total_deposit,
          totalEligibleAmountWithoutTax: transaction.total_eligable_amt_without_tax,
          totalTaxableWithdrawals: transaction.total_no_taxable_withdraw,
          date: transaction.date,
          id: index,
          totalWithdrawals: transaction.total_withdrawal,
          transactionAmount: transaction.txn_amount,
          transactionType: transaction.type,
          withDrawableAmountWothoutTax: transaction.withdraw_amt_without_tax,
        }
      })
    }
    return {
      ...result,
      winnings: balance.win,
      depositAmount: balance.deposit,
      lockedAmount: balance.locked.toString(),
      withdrawableBalance: balance.withdrawable.toString(),
      nonTaxableWithdrawalAmount: balance.non_taxable_withdrawal_amount
    }
  }
}
