import { withRootStore } from '../../models/extensions/with-root-store'
import { Api } from '@baazi-games/js-api-services'
import { Logger } from '@baazi-games/rn-services-logger'
import { Device } from '@baazi-games/rn-utils-device'
import { SNACKBAR_STATUS } from '@constants'
import { flow, types } from 'mobx-state-tree'
const raiseABugActions = (self) => ({
  /***
   * 1. Flow A.
   *      submit bug action that takes , payload, name of media files if any
   * 2. Flow B.
   *      get presigned urls for media files
   *      upload those files on urls , one by one.
   *      call flow A with media files and payload.
   */

  // flow A
  submitBugs: flow(function* (payload:BugRequestRequestJson) {
    try {
      self.updateLimitExhaustedFlag(false)
      const requestJson: BugRequestRequestJson = {
        category: payload.category,
        description: payload.description,
        hand_id: payload.hand_id,
        game_info: payload.game_info,
        device_info: payload.device_info,
        other_info: payload.other_info,
      }
      if (payload?.reported_users_list) { requestJson.reported_users_list = payload.reported_users_list }
      if (payload?.media_files) { requestJson.media_files = payload.media_files }
      const { msg, kind }: BugSubmittedResponse = yield Api.postReportBugs(requestJson)
      if (kind === 'ok') {
        // success
        self.updateLastBugRaisedTimestamp(msg?.timestamp)
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'raiseABug.bugRaisedSuccessfully',
        })
        return true
      } else {
        // failure
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: `raiseABug.commonError` })
        return false
      }
    } catch (error) {
      // failure
      error?.code === "PAV04290001"
        ? self.updateLimitExhaustedFlag(true)
        : self.rootStore.onApiError({ error, defaultError: 'fallbackMessage' })
      Logger.log("Error in submitBugs:flow ~ submitBugs:", JSON.stringify (error))
      return false
    }
  }),

  // flow B
  submitBugsWithMedia: flow(function* (payload:BugRequestRequestJson, mediaFiles: MediaFiles) {
    let presignedUrlData: MediaPresignedData
    const uploadSuccess: boolean[] = []
    const successfullyUploadedMedia: string[] = []
    // 0. setting media files count
    self.updateLimitExhaustedFlag(false)
    self.updateUploadMediaFilesCount(mediaFiles.length, 0)
    self.isUploading = true // to hide active table button.

    // 1. get presigned data - return false if unsuccessful
    try {
      const requestJsonForPresignedUrl: RaiseABugSignedUrlPayload = {
        media_files: mediaFiles.map((item) => ({
          file_name: item.file_name,
          file_size: item.file_size
        }))
      }

      const { msg }: RaiseABugSignedUrlResponse = yield Api.getRaiseABugPresignedUrls(requestJsonForPresignedUrl)
      if (msg && msg.data?.length) {
        // success
        presignedUrlData = msg.data
      } else {
        // failure - getting presigned url failed
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: `raiseABug.commonError` })
        self.isUploading = false
        return false
      }
    } catch (error) {
      // failure - getting presigned url failed
      error?.code === "PAV04290001"
        ? self.updateLimitExhaustedFlag(true)
        : self.rootStore.onApiError({ error, defaultError: 'fallbackMessage' })
      Logger.log("Error in submitBugsWithMedia:flow ~ getRaiseABugPresignedUrls:", JSON.stringify(error))
      self.isUploading = false
      return false
    }

    // 2. upload to S3 - return false if unsuccessful
    self.apiAbortControllers = []
    for (let i = 0; i < presignedUrlData.length; i++) {
      try {
        const requestJsonForS3Upload = {
          uri: Device.isIOS ? mediaFiles[i]?.file_uri?.replace('file://', '') : mediaFiles[i]?.file_uri,
          uploadUrl: presignedUrlData[i].url,
          fileType: mediaFiles[i]?.file_type,
          fileName: mediaFiles[i]?.file_name,
        }
        const controller = new AbortController()
        self.apiAbortControllers[i] = controller
        const { kind } = yield Api.putUploadBugMedia(requestJsonForS3Upload, controller)
        if (kind === 'ok') {
          self.uploadedMediaFiles += 1
          uploadSuccess[i] = true
        } else {
          // upload failed of uploadSuccess[i]
          uploadSuccess[i] = false
          // failed to upload presignedUrlItem
        }
      } catch (e) {
        // upload api failure
        if (!self.isAbortedByUser) {
          self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: `raiseABug.commonError` })
          Logger.log("Error in  getPresignedUrlsAndUpload:flow ~ putUploadImage:", JSON.stringify(e))
        }
        self.isAbortedByUser = false
        self.isUploading = false
        return false
      }
    }

    // 3. if uploads were successful. push the successfull media, clear the reference of api abort controllers
    self.apiAbortControllers = null
    if (!uploadSuccess.length) {
      // failure - none of user selected media files were uploaded
      Logger.log("Error in media uploading")
      self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: `raiseABug.commonError` })
      self.isUploading = false
      return false
    } else {
      for (let i = 0; i < uploadSuccess.length; i++) {
        if (uploadSuccess[i]) {
          successfullyUploadedMedia.push(presignedUrlData[i].id)
        }
      }
    }

    if (successfullyUploadedMedia.length) {
      payload.media_files = successfullyUploadedMedia
    }

    self.isUploading = false
    return yield self.submitBugs(payload)
  }),

  updateLimitExhaustedFlag: (newValue: boolean) => {
    self.limitExhaustedFlag = newValue
  },

  updateLastBugRaisedTimestamp: (timestamp: number) => {
    self.lastBugRaisedTimestamp = timestamp
  },

  updateUploadMediaFilesCount: (totalMediaFiles: number = 0, uploadedMediaFiles: number = 0) => {
    self.totalMediaFiles = totalMediaFiles
    self.uploadedMediaFiles = uploadedMediaFiles
  },

  updateIsDescriptionFilled: (newValue: boolean) => {
    if (newValue !== self.isDescriptionFilled) {
      self.isDescriptionFilled = newValue
    }
  },

  updateIsGoBackModalVisible: (newValue: boolean) => {
    if (newValue !== self.isGoBackModalVisible) {
      self.isGoBackModalVisible = newValue
    }
  },

  cancelUploads: () => {
    if (Array.isArray(self.apiAbortControllers) && self.apiAbortControllers) {
      self.apiAbortControllers.map(controllers => controllers.abort("USER_CANCEL"))
      self.apiAbortControllers = null
      self.isAbortedByUser = true
    }
  },
  resetStore: () => {
    // logout user handling.
    self.limitExhaustedFlag = false
    self.lastBugRaisedTimestamp = 0
    self.apiAbortControllers = null
    self.totalMediaFiles = 0
    self.uploadedMediaFiles = 0
    self.isUploading = false
    self.isGoBackModalVisible = false
    self.isDescriptionFilled = false
  },

})

export const RaiseABugModel = types
  .model('RaiseABugStore')
  .extend(withRootStore)
  .volatile(() => ({
    limitExhaustedFlag: false,
    lastBugRaisedTimestamp: 0,
    apiAbortControllers: null,
    totalMediaFiles: 0,
    uploadedMediaFiles: 0,
    isUploading: false,
    isGoBackModalVisible: false,
    isDescriptionFilled: false,
  }))
  .actions(raiseABugActions)
  interface RaiseABugSignedUrlPayload {
      media_files: {
          file_name: string
          file_size: number
      }[];
  }

  type MediaFiles = {
    file_name: string
    file_uri: string
    file_size: number
    file_type: string
  }[]

  type MediaPresignedData = {
    url: string
    id: string
  }[]
  interface RaiseABugSignedUrlResponse{
    msg:{
      data: MediaPresignedData
    }
    kind: string
  }
  interface BugSubmittedResponse {
    msg:{
      timestamp: number
    }
    kind: string
  }
  interface BugRequestRequestJson {
      category: string,
      description: string
      hand_id: string
      game_info: {
        table_id: string,
        game_type: string
        minigames_type_id: number
        stake_bb: string
        tournament_id?: string
        hand_replayer_link?: string
      },
      device_info: {
        ip?: string
        os_name?: string
        os_version?: string
        device_name?: string
        device_type?: string
      },
      other_info: {
        app_version?: string
      },
      reported_users_list?: Array<string>
      media_files?:Array<string>
  }
