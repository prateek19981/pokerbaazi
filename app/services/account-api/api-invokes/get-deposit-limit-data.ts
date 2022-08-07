import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetDepositLimitData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch deposit limit data
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_DEPOSIT_LIMIT, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    const NUMBER_OF_TRANSACTION_PER_TRANSACTION = '1'
    const { daily, weekly, transaction, monthly, updated_date: updatedDate = '', is_winning_player: isWinningPlayer, deposit_level: depositLevel, deposit_limit_cooling_period: depositLimitCoolingPeriod } = data

    const { amt_limit: transactionAmountLimit } = transaction
    const { amt_limit: dailyAmountLimit, no_of_trans: dailyTransactionLimit } = daily
    const { amt_limit: weeklyAmountLimit, no_of_trans: weeklyTransactionLimit } = weekly
    const { amt_limit: monthlyAmountLimit, no_of_trans: monthlyTransactionLimit } = monthly
    const limitPerDay = {
      numberOfTransactions: dailyTransactionLimit.toString(),
      depositLimitAmount: dailyAmountLimit.toString(),
    }
    const limitPerWeek = {
      numberOfTransactions: weeklyTransactionLimit.toString(),
      depositLimitAmount: weeklyAmountLimit.toString(),
    }
    const limitPerMonth = {
      numberOfTransactions: monthlyTransactionLimit.toString(),
      depositLimitAmount: monthlyAmountLimit.toString(),
    }
    const limitPerTransaction = {
      numberOfTransactions: NUMBER_OF_TRANSACTION_PER_TRANSACTION,
      depositLimitAmount: transactionAmountLimit.toString(),
    }

    return { limitPerTransaction, limitPerDay, limitPerWeek, limitPerMonth, updatedDate, isWinningPlayer, depositLevel, depositLimitCoolingPeriod }
  }
}
