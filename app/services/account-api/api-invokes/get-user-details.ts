import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetProfileDetails implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user details
   */
  async invoke(params): Promise<DefaultResult> {
    const queryParams = params.value.map((key) => {
      return `'${key}'`
    })
    const queryString = `${params.key}=[${queryParams}]`
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_PROFILE}?${queryString}`, {
      transformResponse: this.transformResponse,
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    const {
      personal_info: personalInfo,
      account_detail: accountDetail,
      pan_detail: panDetail,
      address_proof: addressProof,
      support_docs: supportDocs,
      current_lb_stats: currentLBStats,
      daily_lb_winnings: dailyLbWinnings,
      lifetime_lb_winnings: lifetimeLbWinnings,
      ftd_details: ftdDetails,
      username_status: userNameChangeDetails,
      post_signup_bonus_code: postSignupBonus,
      personalized_target: personalisedTarget,
    } = response.data

    let resultantObject = {}
    if (personalInfo) {
      const personalInformation = {
        firstName: personalInfo.first_name,
        lastName: personalInfo.last_name,
        email: personalInfo.email,
        emailVerified: personalInfo.email_verify || 0,
        mobile: personalInfo.mobile,
        gender: personalInfo.gender,
        dateOfBirth: personalInfo.dob,
        facebookId: personalInfo.fb_id || '',
        googleId: personalInfo.g_id || '',
        docUpdatedDate: personalInfo.document_updated_date,
        avatarImg: Number(personalInfo.avatar_img),
        username: personalInfo.username,
        uuid: personalInfo.uuid,
      }
      resultantObject = { ...resultantObject, personalInformation }
    }
    if (accountDetail) {
      const {
        verification_status: verificationStatus,
        account_holder_name: accountHolderName,
        account_type: accountType,
        account_number: accountNumber,
        bank_ifsc_code: ifscCode,
        bank_name: bankName,
        branch_name: branchName,
        document_updated_date: docUpdatedDate,
      } = accountDetail
      const account = {
        verificationStatus,
        accountHolderName,
        accountType,
        accountNumber,
        ifscCode,
        bankName,
        branchName,
        docUpdatedDate,
      }
      resultantObject = { ...resultantObject, account }
    }
    if (panDetail) {
      const panCard = {
        verificationStatus: panDetail.verification_status || 0,
        panNumber: panDetail.pan_no,
        docUpdatedDate: panDetail.document_updated_date,
      }
      resultantObject = { ...resultantObject, panCard }
    }
    if (addressProof) {
      const { documents, address } = addressProof
      const { address_1: addressFirst, address_2: addressSecond, city, state, country, pin_code: pinCode } = address
      const addressProofInfo = {
        documents: {
          documentType: documents.document_type,
          documentNumber: documents.document_no,
          verificationStatus: documents.verification_status ? documents.verification_status : 0,
          docUpdatedDate: documents.document_updated_date,
        },
        address: {
          addressFirst,
          addressSecond,
          city,
          state,
          country,
          pinCode,
          verificationStatus: address.verification_status ? address.verification_status : 0,
          docUpdatedDate: address.document_updated_date,
        },
      }
      resultantObject = { ...resultantObject, addressProof: addressProofInfo }
    }
    if (supportDocs) {
      const supportedDocuments = supportDocs.map((object) => {
        return {
          filePath: object.file_path,
          verificationStatus: object.verification_status || 0,
          docUpdatedDate: object.document_updated_date,
        }
      })
      resultantObject = { ...resultantObject, supportedDocuments }
    }
    if (currentLBStats) {
      const currentLBWinnings = {
        leaderboardId: currentLBStats.leaderboard_id,
        leaderboardGroupId: currentLBStats.leaderboard_group_id,
        paidPlaces: currentLBStats.paid_places,
        lbEndTime: currentLBStats.lb_end_time,
        topPrize: currentLBStats.top_prize,
        rank: currentLBStats.rank,
        coins: currentLBStats.coins,
        winning: currentLBStats.winning
      }
      resultantObject = { ...resultantObject, currentLBWinnings }
    }
    if (ftdDetails) {
      const ftdBonus = {
        ftdStatus: !!ftdDetails.ftd_status,
        ftdPromotionMsg: ftdDetails.ftd_promotion_msg || '',
        ftdFeaturedCode: ftdDetails.ftd_featured_code || '',
      }
      resultantObject = { ...resultantObject, ftdBonus }
    }
    if (userNameChangeDetails) {
      const userNameDetails = {
        isChanged: userNameChangeDetails.is_changed || false,
        sessionCount: userNameChangeDetails.session_count || null,
      }
      resultantObject = { ...resultantObject, userNameDetails }
    }

    if (postSignupBonus) {
      const postSignupBonusCode = {
        isBonusApplicable: postSignupBonus.is_bonus_applicable || false,
        bonusExpiry: postSignupBonus.bonus_expiry || '',
      }
      resultantObject = { ...resultantObject, postSignupBonusCode }
    }

    if (personalisedTarget) {
      const personalisedTargets = {
        hasActiveTargets: personalisedTarget.has_active_targets || false,
        hasExpiredTargets: personalisedTarget.has_expired_targets || false,
        activeTargets: personalisedTarget.active_targets.map((target) => {

          const milestones = []
          target.milestones?.forEach((milestoneItem) => {
            const milestone = {
              milestoneId: milestoneItem.milestone_id,
              coins: milestoneItem.coins,
              prizes: []
            }
            milestoneItem.prizes.forEach((prize) => {
              milestone.prizes.push({
                type: prize.type,
                value: prize.value,
                tournamentName: prize.tournament_name,
                tournamentStartDate: prize.tournament_start_date
              })
            })
            milestones.push(milestone)
          })

          const activeMilestone = milestones.find((milestone) => milestone.coins > target.total_coins_earned - target.total_coins_consumed) || milestones[milestones.length - 1]
          return {
            targetId: target.target_id,
            targetName: target.target_name,
            expireOn: target.expire_on,
            createdOn: target.created_on,
            isSeen: target.is_seen,
            totalCoinsEarned: target.total_coins_earned,
            totalCoinsConsumed: target.total_coins_consumed,
            totalEligibleCoins: target.total_coins_earned - target.total_coins_consumed,
            milestones,
            activeMilestone,
            stakes: target.stakes?.map((stake) => ({
              smallBlind: stake.small_blind,
              bigBlind: stake.big_blind
            })) || [],
            gameTypes: target.game_types?.map((stake) => ({
              miniGamesTypeId: stake.minigames_type_id,
              miniGamesTypeName: stake.minigames_type_name
            })) || [],
            tournamentTypes: target.tournament_types?.map((stake) => ({
              tournamentTypeId: stake.tournament_type_id,
              tournamentTypeName: stake.tournament_type_name
            })) || []
          }
        }),
      }
      resultantObject = { ...resultantObject, personalisedTargets }
    }
    resultantObject = { ...resultantObject, dailyLbWinnings, lifetimeLbWinnings }
    return resultantObject
  }
}
