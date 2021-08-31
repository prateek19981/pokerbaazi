import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'

import { API_PATH, API_OK } from '../network/api-constants'

export class GetReferralList implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_REFERRALLIST, {
      transformResponse: this.transformResponse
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
    const { _data = [] } = response
    const data = [
      {
        "referral_name": "rocky",
        "mobile": "987XXXXX22",
        "total_bonus_earned": 0,
        "pan_status": "approved",
        "bonus_breakup": [
          {
            "activity_key": "registration",
            "activity_desc": "Register+PAN",
            "bonus_earned": 100,
            "coin_type": "RCB",
            "txn_status": 'success'
          },
          {
            "activity_key": "recurrence_deposit",
            "activity_desc": "Recurring Deposit",
            "bonus_earned": 1000,
            "coin_type": "RCB"
          },
          {
            "activity_key": "rakeback",
            "activity_desc": "Rakeback",
            "total_coins": 400,
            "coin_type": "Commission Balance",
            "slabs": [
              {
                "slab_no": 1,
                "slab_start": 0,
                "slab_end": 2000,
                "rakeback_earned": 500,
                "expected_earings": 1000
              },
              {
                "slab_no": 2,
                "slab_start": 2001,
                "slab_end": 10000,
                "rakeback_earned": 0,
                "expected_earings": 16000
              },
              {
                "slab_no": 3,
                "slab_start": 10001,
                "rakeback_earned": 0,
                "expected_earings": 97300
              }
            ]
          }
        ]
      },
      {
        "referral_name": "rangakuta",
        "mobile": "907XXXXX22",
        "total_bonus_earned": 0,
        "pan_status": "pending",
        "bonus_breakup": [
          {
            "activity_key": "registration",
            "activity_desc": "Register+PAN",
            "bonus_earned": 100,
            "coin_type": "RCB",
            "txn_status": 'pending'
          },
          {
            "activity_key": "recurrence_deposit",
            "activity_desc": "Recurring Deposit",
            "bonus_earned": 500,
            "coin_type": "RCB"
          },
          {
            "activity_key": "rakeback",
            "activity_desc": "Rakeback",
            "total_coins": 400,
            "coin_type": "Commission Balance",
            "slabs": [
              {
                "slab_no": 1,
                "slab_start": 0,
                "slab_end": 2000,
                "rakeback_earned": 1500,
                "expected_earings": 1000
              },
              {
                "slab_no": 2,
                "slab_start": 2001,
                "slab_end": 10000,
                "rakeback_earned": 0,
                "expected_earings": 16000
              },
              {
                "slab_no": 3,
                "slab_start": 10001,
                "rakeback_earned": 0,
                "expected_earings": 97300
              }
            ]
          }
        ]
      }
    ]
    const getStageStatus = (rakebackEarned, expectedEarnings) => {
      if (rakebackEarned < expectedEarnings && rakebackEarned > 0) {
        return 'active'
      } else if (rakebackEarned >= expectedEarnings) {
        return 'completed'
      } else {
        return 'inactive'
      }

    }
    // @ts-ignore
    const getPanStatus = (panStatus, txnStatus) => {
      if (panStatus === 'pending' && txnStatus === 'pending') {
        return 'pending'
      } else if (panStatus === 'approved' && txnStatus === 'pending') {
        return 'missed'
      } else if (panStatus === 'approved' && txnStatus === 'success') {
        return 'completed'
      }
    }

    const getStagesBreakup = (data, panStatus) => {
      const arr = []
      data.forEach(item => {
        if (item.activity_key === 'rakeback') {
          item.slabs.forEach(i => {
            arr.push({
              key: item.activity_key,
              earned: i.rakeback_earned,
              totalCoins: item.total_coins,
              title: `Rake Slab ${i.slab_no}`,
              slabRange: `${i.slab_start}${i.slab_end ? ` - ${i.slab_end}` : ' and above'}`,
              status: getStageStatus(i.rakeback_earned, i.expected_earings),
              rakebackEarned: i.rakeback_earned,
              expectedEarnings: i.expected_earings
            })
          })
        } else if (item.activity_key === 'recurrence_deposit') {
          // confirm
        } else if (item.activity_key === 'registration') {
          arr.push({ key: item.activity_key, earned: item.bonus_earned, coinType: 'RCB', status: getPanStatus(panStatus, item.txn_status) })
        }
      })
      return arr
    }
    const referralList = data.map(item => {
      return {
        referralName: item.referral_name,
        mobile: item.mobile,
        totalBonusEarned: item.total_bonus_earned,
        stages: getStagesBreakup(item.bonus_breakup, item.pan_status)
      }
    })

    return { referralList }
  }

}
