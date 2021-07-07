import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'

export class GetMyRewardsStoreProducts implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.MY_REWARDS_STORE_PRODUCTS}?${queryString}`, {
      baseURL: 'https://virtserver.swaggerhub.com/moonshinetech/BaaziRewards/1',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const productsList = []
    for (const obj of response.data.list) {
      const {
        product_id: productId,
        title,
        title_text_color: titleTextColor,
        sub_title: subTitle,
        sub_title_text_color: subTitleTextColor,
        desc,
        image,
        image_2x: image2x,
        image_3x: image3x,
        background_image: backgroundImage,
        background_image_2x: backgroundImage2x,
        background_image_3x: backgroundImage3x,
        shareable_image: shareableImage,
        shareable_image_2x: shareableImage2x,
        shareable_image_3x: shareableImage3x,
        shareable_message: shareableMessage,
        category_key: categoryKey,
        reward_delivery_type: rewardDeliveryType,
        diamonds_required: diamondsRequired,
        diamond_btn_text_color: diamondBtnTextColor,
        diamond_btn_bg_color: diamondBtnBgColor,
        claim_btn_text_color: claimBtnTextColor,
        claim_btn_bg_color: claimBtnBgColor,
        tournament_name: tournamentName,
        tournament_start_date: tournamentStartDate
      } = obj
      productsList.push({ productId, title, titleTextColor: `#${titleTextColor}`, subTitle, subTitleTextColor: `#${subTitleTextColor}`, desc, image, image2x, image3x, backgroundImage, backgroundImage2x, backgroundImage3x, shareableImage3x, shareableMessage, categoryKey, rewardDeliveryType, diamondsRequired, diamondBtnTextColor: `#${diamondBtnTextColor}`, diamondBtnBgColor: `#${diamondBtnBgColor}`, claimBtnTextColor: `#${claimBtnTextColor}`, claimBtnBgColor: `#${claimBtnBgColor}`, tournamentName, tournamentStartDate })
    }

    return { productsList, totalRecords: response.data.total_Records }
  }
}
