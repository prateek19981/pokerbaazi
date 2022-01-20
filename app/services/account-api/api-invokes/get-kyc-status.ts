/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetKycStatus implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch KYC status
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_KYC_STATUS, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = (result) => {
    if (result?.status === 'fail') return result
    const {
      remaining_steps: kycRemainingStep,
      status,
      doc_details: docDetails,
      message,
      invoid_fail: invoidFail,
      active_method: activeMethod,
      address_documents: addressDocuments,
      state_data: stateData
    } = result.response?.data[0]
    const kycStepStatus = status.replace('_', ' ')
    let transformDetails = {}
    if (docDetails) {
      transformDetails = {
        address: {
          documentNumber: docDetails.address.document_number,
          documentSubType: docDetails.address.document_sub_type,
          documentStatus: docDetails.address.document_status.toLowerCase(),
          documentComment: docDetails.address.document_comment,
        },
        pan: {
          documentNumber: docDetails.pan.document_number,
          documentStatus: docDetails.pan.document_status.toLowerCase(),
          documentComment: docDetails.pan.document_comment,
        },
        bankDetails: {
          accountNumber: docDetails.bank_details.account_number,
          ifscCode: docDetails.bank_details.ifsc_code,
          documentStatus: docDetails.bank_details.document_status.toLowerCase(),
          documentComment: docDetails.bank_details.document_comment,
          bankUpdateComment: docDetails.bank_details.bank_update_comment,
          bankUpdateStatus: docDetails.bank_details.bank_update_status,
        },
      }
    }

    let transformedDocuments = []
    if (addressDocuments) {
      transformedDocuments = addressDocuments.map((item) => ({
        value: item.key,
        label: item.name,
      }))
    }

    const resultantObject = {
      kycRemainingStep,
      kycStepStatus,
      docDetails: transformDetails,
      message,
      activeMethod,
      addressDocuments: transformedDocuments,
      invoidFail,
      stateName: stateData?.state_name || ''
    }
    return { ...resultantObject }
  }
}
