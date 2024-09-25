import { SNACKBAR_STATUS, SnackbarStatus, ToasterPriority } from '@constants'
import { StoreRef } from '@models'
import { Logger } from '@services'
import { AndroidUtils, Camera, Device, trackEventCleverTap } from '@utils'
import { RefObject } from 'react'
import RNShare from 'react-native-share'
import ViewShot, { captureRef } from 'react-native-view-shot'
import { screenId } from './poker-modal-winner-popup.types'

export const PokerModalWinnerPopupUtils = {
  showDownloadSuccess: (): void => {
    const snackbarData = { id: screenId, status: SNACKBAR_STATUS.SUCCESS, error: 'winnerImage.downloadSuccess' }
    StoreRef.store?.ToasterStore.showSnackbar(snackbarData, { priority: ToasterPriority.HIGH })
  },

  showDownloadFailed: (): void => {
    const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'winnerImage.downloadFailed' }
    StoreRef.store?.ToasterStore.showSnackbar(snackbarData, { priority: ToasterPriority.HIGH })
  },

  checkPermission: async (showSnackbar: boolean = true): Promise<boolean> => {
    if (Device.isAndroid) {

      // if (Platform.Version >= 33) {
      //   return Promise.all([
      //     PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES),
      //     PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO),
      //   ]).then(
      //     ([hasReadMediaImagesPermission, hasReadMediaVideoPermission]) =>
      //       hasReadMediaImagesPermission && hasReadMediaVideoPermission,
      //   );
      // } else {
      //   return PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
      // }

      const hasPermission = await AndroidUtils.checkPermission(AndroidUtils.WRITE_EXTERNAL_STORAGE)
      if (!hasPermission && showSnackbar) {
        StoreRef.store?.ToasterStore.showSnackbar(
          {
            status: SnackbarStatus.FAILURE,
            error: 'commonMessages.storagePermissionDenied'
          },
          { priority: ToasterPriority.HIGH }
        )
        return false
      }
    }
    return true
  },

  captureViewShot: async (viewShotRef: RefObject<ViewShot>, fileName: string = 'PokerBaazi-Winner'): Promise<string> => await captureRef(viewShotRef, {
    format: 'png',
    quality: 0.8,
    fileName
  }),

  download: async (viewShotRef: RefObject<ViewShot>, fileName: string = 'PokerBaazi-Winner', event: string = '', eventData = {}, showSnackbar: boolean = true): Promise<void> => {
    try {
      if (event) {
        trackEventCleverTap(event, StoreRef.store?.AuthStore, {
          action: 'saved',
          ...eventData
        })
      }

      const hasPermission = await PokerModalWinnerPopupUtils.checkPermission()
      if (!hasPermission) {
        return
      }

      const uri = await PokerModalWinnerPopupUtils.captureViewShot(viewShotRef, fileName)
      if (uri) {
        const image = await Camera.save(uri, { type: 'photo' })
        if (image) {
          showSnackbar && PokerModalWinnerPopupUtils.showDownloadSuccess()
        } else {
          showSnackbar && PokerModalWinnerPopupUtils.showDownloadFailed()
        }
      } else {
        showSnackbar && PokerModalWinnerPopupUtils.showDownloadFailed()
      }
    } catch (error) {
      Logger.log(`PokerModalWinnerPopupUtils - download - Error: ${error}`)
      showSnackbar && PokerModalWinnerPopupUtils.showDownloadFailed()
    }
  },

  share: async (message: string, viewShotRef: RefObject<ViewShot> | null, fileName: string = 'PokerBaazi-Winner', event: string = '', eventData = {}): Promise<void> => {
    try {
      if (event) {
        trackEventCleverTap(event, StoreRef.store?.AuthStore, { action: 'shared', ...eventData })
      }

      const uri = viewShotRef ? await PokerModalWinnerPopupUtils.captureViewShot(viewShotRef, fileName) : undefined
      if (uri || message) {
        const shareData = {
          url: uri,
          message: Device.isIOS && uri ? undefined : message,
          title: 'PokerBaazi Skill Card',
          subject: fileName,
          type: uri ? 'image/jpeg' : undefined
        }
        await RNShare.open(shareData)
      }
    } catch (e) {
      console.log('error in sharing', e)
    }
  }
}
