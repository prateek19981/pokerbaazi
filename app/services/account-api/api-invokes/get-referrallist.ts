import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetReferralList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_REFERRALLIST_V2}?${queryString}`, {
      transformResponse: this.transformResponse,
    })

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data = [] } = response
    // TODO - remove below after confirming response
    const _data = data.list ? data.list : data

    // @ts-ignore
    const getStageStatus = (totalCoins, slabStart, slabEnd, docStatus) => {
      if (totalCoins === 0 && slabStart === 0 && (docStatus === 'completed' || docStatus === 'missed')) {
        return 'active'
      } else if (totalCoins >= slabEnd) {
        return 'completed'
      } else if ((totalCoins + 1 < slabStart) || (totalCoins === 0 && slabStart === 0 && docStatus === 'pending')) {
        return 'inactive'
      } else if (
        ((slabStart !== 0 && totalCoins + 1 >= slabStart) || (slabStart === 0 && totalCoins > slabStart)) &&
        (totalCoins < slabEnd || slabEnd === undefined)
      ) {
        return 'active'
      }
    }

    // @ts-ignore
    const getDocStatus = (docStatus, txnStatus, totalCoins) => {
      if (totalCoins === 0 && docStatus === 'pending' && txnStatus === 'pending') {
        return 'active'
      } else if (docStatus === 'pending' && txnStatus === 'pending') {
        return 'pending'
      } else if (docStatus === 'approved' && txnStatus === 'pending') {
        return 'missed'
      } else if (docStatus === 'approved' && txnStatus === 'success') {
        return 'completed'
      }
    }

    const getStagesBreakup = (data, docStatus) => {
      const arr = []
      data.forEach(item => {
        if (item.activity_key === 'rakeback') {
          item.slabs.forEach(i => {
            arr.push({
              key: item.activity_key,
              earned: i.rakeback_earned,
              totalCoins: item.total_coins,
              title: `Coin Slab ${i.slab_no}`,
              slabRange: `${i.slab_start}${i.slab_end ? ` - ${i.slab_end}` : ' and above'}`,
              status: getStageStatus(item.total_coins, i.slab_start, i.slab_end, docStatus),
              rakebackEarned: i.rakeback_earned,
              expectedEarnings: i.expected_earnings,
            })
          })
        } else if (item.activity_key === 'recurrence_deposit') {
          // confirm
        } else if (item.activity_key === 'registration') {
          arr.push({
            key: item.activity_key,
            title: 'DOC Verification',
            earned: item.bonus_earned,
            coinType: 'RCB',
            status: docStatus,
            releaseMethod: item.realeased_method
          })
        }
      })
      return arr
    }

    const referralList = _data?.map(item => {
      const _totalCoins = item.bonus_breakup.filter(i => i.activity_key === 'rakeback')[0].total_coins
      const docTxn = item.bonus_breakup.filter(i => i.activity_key === 'registration')[0].txn_status
      const docStatus = getDocStatus(item.doc_status, docTxn, _totalCoins)
      return {
        referralName: item.referral_name,
        mobile: item.mobile,
        totalBonusEarned: item.total_bonus_earned,
        stages: getStagesBreakup(item.bonus_breakup, docStatus),
        registrationDate: item.reg_date,
        totalCoins: _totalCoins
      }
    })

    const resultantObject = {
      referralList: referralList || [], 
      totalRecords: data.total_records
    }
    
    return { ...resultantObject }
  }
}
