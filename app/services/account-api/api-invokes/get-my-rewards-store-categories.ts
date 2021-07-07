import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetMyRewardsStoreCategories implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.MY_REWARDS_STORE_CATEGORIES, {
      baseURL: 'https://virtserver.swaggerhub.com/moonshinetech/BaaziRewards/1',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const categoriesList = [{ title: 'All', name: 'all' }]
    for (const obj of response.data.list) {
      const {
        // category_id: categoryId,
        title,
        // category_slug: categorySlug,
      } = obj
      categoriesList.push({ title, name: title.trim().toLowerCase() })
    }

    return { categoriesList }
  }
}
