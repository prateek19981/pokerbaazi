import { InAppBrowser } from 'react-native-inappbrowser-reborn'

import { palette } from '@theme'

import { Logger } from '@baazi-games/rn-services-logger'

export const openFullInternalBrowser = async (url: string, headerColor: string = palette.blue04) => {
  try {
    await InAppBrowser.open(url, {
      // iOS Properties
      dismissButtonStyle: 'close',
      preferredBarTintColor: headerColor,
      preferredControlTintColor: 'white',
      readerMode: false,
      animated: true,
      modalPresentationStyle: 'fullScreen',
      modalTransitionStyle: 'coverVertical',
      modalEnabled: false,
      enableBarCollapsing: true,
      // Android Properties
      showTitle: true,
      toolbarColor: headerColor,
      secondaryToolbarColor: 'black',
      navigationBarColor: 'black',
      navigationBarDividerColor: 'black',
      enableUrlBarHiding: true,
      enableDefaultShare: true,
      forceCloseOnRedirection: false,
      // Specify full animation resource identifier(package:anim/name)
      // or only resource name(in case of animation bundled with app).
      animations: {
        startEnter: 'slide_in_right',
        startExit: 'slide_out_left',
        endEnter: 'slide_in_left',
        endExit: 'slide_out_right'
      },
      headers: {
        'my-custom-header': 'my custom header value'
      }
    })
  } catch (e) {
    Logger.log('openFullInternalBrowser error', e)
  }
}
