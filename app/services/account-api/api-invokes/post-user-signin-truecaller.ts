import ApiService from '../network/api-service'
import { AuthResult, BaseApiHandler } from '../network/api-types'
import { API_OK, API_PATH, AUTH_API_TIMEOUT } from '../network/api-constants'
import { config } from '@config'
import { getAppInstanceId } from '@utils'

export class PostUserSigninTrueCaller implements BaseApiHandler {
  /**
   * Function to invoke POST API for User Signin TrueCaller
   */
  async invoke(payload): Promise<AuthResult> {
    const result = await ApiService.getInstance().post(`https://nxtgenapiqa.alphabetabox.com/oauth/user/signin/truecaller`, payload, {
      // baseURL: config.AUTH_URL,
      extras: {
        timeout: AUTH_API_TIMEOUT,
        app_instance_id: await getAppInstanceId(),
      }
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
