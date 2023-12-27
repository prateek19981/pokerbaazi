import { screenId } from './poker-modal-winner-popup.types'
import { SNACKBAR_STATUS, SnackbarStatus, ToasterPriority } from '@constants'
import { AndroidUtils, Camera, Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { captureRef } from 'react-native-view-shot'
import RNShare from 'react-native-share'

export const PokerModalWinnerPopupUtils = {
  showDownloadSuccess: (toasterStore) => {
    const snackbarData = { id: screenId, status: SNACKBAR_STATUS.SUCCESS, error: 'winnerImage.downloadSuccess' }
    toasterStore.showSnackbar(snackbarData, { priority: ToasterPriority.HIGH })
  },

  showDownloadFailed: (toasterStore) => {
    const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'winnerImage.downloadFailed' }
    toasterStore.showSnackbar(snackbarData, { priority: ToasterPriority.HIGH })
  },

  checkPermission: async (toasterStore) => {
    if (Device.isAndroid) {
      const hasPermission = await AndroidUtils.checkPermission(AndroidUtils.WRITE_EXTERNAL_STORAGE)
      if (!hasPermission) {
        toasterStore.showSnackbar({
          status: SnackbarStatus.FAILURE,
          error: 'commonMessages.storagePermissionDenied'
        }, { priority: ToasterPriority.HIGH })
        return false
      }
    }
    return true
  },

  captureViewShot: async (viewShotRef) => {
    const uri = await captureRef(viewShotRef, {
      format: 'png',
      quality: 0.8,
    })
    return uri
  },

  download: async (store, viewShotRef, winnerData) => {
    try {
      trackEventCleverTap(winnerData.handStrength ? TRACK_EVENTS.WINNER_HAND_STRENGTH_POPUP : TRACK_EVENTS.WINNER_BIG_POT_POPUP,
        store.AuthStore, {
          action: 'saved'
        }
      )

      const hasPermission = await PokerModalWinnerPopupUtils.checkPermission(store.ToasterStore)
      if (!hasPermission) {
        return
      }

      const uri = await PokerModalWinnerPopupUtils.captureViewShot(viewShotRef)
      if (uri) {
        const image = Camera.save(uri, { type: 'photo' })
        if (image) {
          PokerModalWinnerPopupUtils.showDownloadSuccess(store.ToasterStore)
        } else {
          PokerModalWinnerPopupUtils.showDownloadFailed(store.ToasterStore)
        }
      } else {
        PokerModalWinnerPopupUtils.showDownloadFailed(store.ToasterStore)
      }

    } catch (e) {
      PokerModalWinnerPopupUtils.showDownloadFailed(store.ToasterStore)
    }
  },

  share: async (store, viewShotRef, event, message) => {
    try {
      trackEventCleverTap(event,
        store.AuthStore, {
          action: 'shared'
        }
      )
      const uri = await PokerModalWinnerPopupUtils.captureViewShot(viewShotRef)
      if (uri) {
        const shareData = {
          url: uri,
          message,
          title: 'PokerBaazi.com',
          subject: 'PokerBaazi Winner',
          type: 'image/jpeg',
        }
        await RNShare.open(shareData)
      }
    } catch (e) {
      console.log('error in sharing', e)
    }
  }
}
