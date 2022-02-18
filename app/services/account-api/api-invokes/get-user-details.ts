import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getAvatarIcon } from '@utils'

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
      transformResponse: this.transformResponse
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
      daily_lb_winnings: dailyLbWinnings,
      lifetime_lb_winnings: lifetimeLbWinnings,
      ftd_details: ftdDetails
    } = response.data
    let resultantObject = {}
    if (personalInfo) {
      const {
        first_name: firstName,
        last_name: lastName,
        email,
        gender,
        dob,
        mobile,
        email_verify: emailVerify,
        fb_id: facebookId,
        g_id: googleId,
        document_updated_date: docUpdatedDate,
        avatar_img: avatarImg
      } = personalInfo
      const personalInformation = {
        email,
        emailVerified: emailVerify || 0,
        mobile,
        gender,
        dateOfBirth: dob,
        firstName,
        lastName,
        facebookId: facebookId || '',
        googleId: googleId || '',
        docUpdatedDate,
        avatarImg: getAvatarIcon(avatarImg)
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
          verificationStatus: documents.verification_status
            ? documents.verification_status
            : 0,
          docUpdatedDate: documents.document_updated_date,
        },
        address: {
          addressFirst,
          addressSecond,
          city,
          state,
          country,
          pinCode,
          verificationStatus: address.verification_status
            ? address.verification_status
            : 0,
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
    if (ftdDetails) {
      const ftdBonus = {
        ftdStatus: ftdDetails.ftd_staus || true,
        ftdPromotionMsg: ftdDetails.ftd_promotion_msg || "Get 100% bonus upto 20000",
        ftdFeaturedCode: ftdDetails.ftd_featured_code || "FTD100",
      }
      resultantObject = { ...resultantObject, ftdBonus }
    }
    resultantObject = { ...resultantObject, dailyLbWinnings, lifetimeLbWinnings }
    return resultantObject
  }
}
