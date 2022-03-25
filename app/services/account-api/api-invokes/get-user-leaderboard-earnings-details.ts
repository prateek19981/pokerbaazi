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
      promotionEarnings: { cashSmash: null, lic: null, cashRoyale: null },
    }

    const data = response?.data

    if (data) {
      result.totalEarnings = data?.total_earnings || 0
      result.currentDayEarnings = data?.current_day_earnings || 0
      result.currentWeekEarnings = data?.current_week_earnings || 0
      result.currentMonthEarnings = data?.current_month_earnings || 0
      result.earningSince = data?.earning_since || ''
      const promotionWiseEarnings = data?.promotion_wise_earnings
      if (promotionWiseEarnings?.cashroyale) {
        result.promotionEarnings.cashRoyale = {
          label: promotionWiseEarnings.cashroyale.label || '',
          earnings: promotionWiseEarnings.cashroyale.earnings || 0,
          isActive: !!promotionWiseEarnings.cashroyale.is_active,
          imageUrl: promotionWiseEarnings.cashroyale.icon_url?.['3x'] || ''
        }
      }
      if (promotionWiseEarnings?.cashsmash) {
        result.promotionEarnings.cashSmash = {
          label: promotionWiseEarnings.cashsmash.label || '',
          earnings: promotionWiseEarnings.cashsmash.earnings || 0,
          isActive: !!promotionWiseEarnings.cashsmash.is_active,
          imageUrl: promotionWiseEarnings.cashsmash.icon_url?.['3x'] || ''
        }
      }
      if (promotionWiseEarnings?.lic) {
        result.promotionEarnings.lic = {
          label: promotionWiseEarnings.lic.label || '',
          earnings: promotionWiseEarnings.lic.earnings || 0,
          isActive: !!promotionWiseEarnings.lic.is_active,
          imageUrl: promotionWiseEarnings.lic.icon_url?.['3x'] || ''
        }
      }
    }
    return result
  }
}
