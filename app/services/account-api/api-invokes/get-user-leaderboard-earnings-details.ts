import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetUserLeaderboardEarningsDetails implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user credentials
   * @param data
   */
  async invoke(): Promise<any> {
    const result = await ApiService.getInstance().get(`${API_PATH.GET_USER_LEADERBOARD_EARNINGS}`, {
      baseURL: config.ACCOUNT_API,
      transformResponse: this.transformResponse,
    })

    return {
      kind: API_OK,
      data: result?.data,
    }
  }

  transformResponse = ({ response }) => {
    const result = {
      totalEarnings: 0,
      currentDayEarnings: 0,
      currentWeekEarnings: 0,
      currentMonthEarnings: 0,
      earningSince: '',
      promotionEarnings: { cashAnniversary: null, cashSmash: null, lic: null, cashRoyale: null, aof: null },
      promotionWiseEarnings: []
    }

    function getPromotionEarnings(promotionWiseEarning) {
      return {
        label: promotionWiseEarning.label || '',
        earnings: promotionWiseEarning.earnings || 0,
        isActive: !!promotionWiseEarning.is_active,
        imageUrl: promotionWiseEarning.icon_url?.['3x'] || '',
        id: promotionWiseEarning.id
      }
    }

    const promotionWiseEarningPresets = {
      'cash_anniversary': 'cashAnniversary',
      'cash_royale': 'cashRoyale',
      'cash': 'cashSmash',
      'lic': 'lic',
      'aof': 'aof',
      'summer_cash_carnival': 'summerCashCarnival'
    }

    const data = response?.data
    if (data) {
      result.totalEarnings = data?.total_earnings || 0
      result.currentDayEarnings = data?.current_day_earnings || 0
      result.currentWeekEarnings = data?.current_week_earnings || 0
      result.currentMonthEarnings = data?.current_month_earnings || 0
      result.earningSince = data?.earning_since || ''
      // result.promotionWiseEarnings = data?.promotion_wise_earnings || []
      result.promotionWiseEarnings = (data?.promotion_wise_earnings || []).map(getPromotionEarnings)
      data?.promotion_wise_earnings.forEach(promotionWiseEarning => {
        result.promotionEarnings[promotionWiseEarningPresets[promotionWiseEarning.id]] = {
          label: promotionWiseEarning.label || '',
          earnings: promotionWiseEarning.earnings || 0,
          isActive: !!promotionWiseEarning.is_active,
          imageUrl: promotionWiseEarning.icon_url?.['3x'] || '',
          id: promotionWiseEarning.id
        }
      })
    }
    return result
  }
}
