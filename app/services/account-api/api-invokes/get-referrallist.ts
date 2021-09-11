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

    // const data = [
    //   {
    //     "referral_name": "rocky",
    //     "mobile": "987XXXXX22",
    //     "total_bonus_earned": 0,
    //     "pan_status": "approved",
    //     "reg_date": "2021-08-13 14:01:46",
    //     "bonus_breakup": [
    //       {
    //         "activity_key": "registration",
    //         "activity_desc": "Register+PAN",
    //         "bonus_earned": 100,
    //         "coin_type": "RCB",
    //         "txn_status": 'success'
    //       },
    //       {
    //         "activity_key": "recurrence_deposit",
    //         "activity_desc": "Recurring Deposit",
    //         "bonus_earned": 1000,
    //         "coin_type": "RCB"
    //       },
    //       {
    //         "activity_key": "rakeback",
    //         "activity_desc": "Rakeback",
    //         "total_coins": 400,
    //         "coin_type": "Commission Balance",
    //         "slabs": [
    //           {
    //             "slab_no": 1,
    //             "slab_start": 0,
    //             "slab_end": 2000,
    //             "rakeback_earned": 500,
    //             "expected_earings": 1000
    //           },
    //           {
    //             "slab_no": 2,
    //             "slab_start": 2001,
    //             "slab_end": 10000,
    //             "rakeback_earned": 0,
    //             "expected_earings": 16000
    //           },
    //           {
    //             "slab_no": 3,
    //             "slab_start": 10001,
    //             "rakeback_earned": 0,
    //             "expected_earings": 97300
    //           }
    //         ]
    //       }
    //     ]
    //   },
    //   {
    //     "referral_name": "rangakuta",
    //     "mobile": "907XXXXX22",
    //     "total_bonus_earned": 0,
    //     "pan_status": "pending",
    //     "reg_date": "2021-08-13 14:01:46",
    //     "bonus_breakup": [
    //       {
    //         "activity_key": "registration",
    //         "activity_desc": "Register+PAN",
    //         "bonus_earned": 100,
    //         "coin_type": "RCB",
    //         "txn_status": 'pending'
    //       },
    //       {
    //         "activity_key": "recurrence_deposit",
    //         "activity_desc": "Recurring Deposit",
    //         "bonus_earned": 500,
    //         "coin_type": "RCB"
    //       },
    //       {
    //         "activity_key": "rakeback",
    //         "activity_desc": "Rakeback",
    //         "total_coins": 2987,
    //         "coin_type": "Commission Balance",
    //         "slabs": [
    //           {
    //             "slab_no": 1,
    //             "slab_start": 0,
    //             "slab_end": 2000,
    //             "rakeback_earned": 1500,
    //             "expected_earings": 1000
    //           },
    //           {
    //             "slab_no": 2,
    //             "slab_start": 2001,
    //             "slab_end": 10000,
    //             "rakeback_earned": 0,
    //             "expected_earings": 16000
    //           },
    //           {
    //             "slab_no": 3,
    //             "slab_start": 10001,
    //             "rakeback_earned": 0,
    //             "expected_earings": 97300
    //           }
    //         ]
    //       }
    //     ]
    //   }
    // ]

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
            title: 'PAN Verification',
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

    return { referralList: referralList || [] }
  }
}
