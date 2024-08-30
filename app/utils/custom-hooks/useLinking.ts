import { deeplinkNavigate, REDIRECTION_TYPE, RootNavigation } from '@utils'
import { useEffect } from 'react'
import { Linking } from 'react-native'
import { useStores } from '@models'

const headerNames = {
  'faq': 'FAQ',
  'rake-structure': 'Rake Structure',
  'rngcertification': 'RNG Certificate',
  'terms-of-use': 'Terms and Conditions',
  'disclaimer': 'Disclaimer',
  'privacy-policy': 'Privacy Policy',
  'sitemap': 'Sitemap',
  'responsible-gaming': 'Responsible Gaming',
  'about-activity-list': 'Welfare',
  'fairplay': 'Fairplay',
  'network-rules': 'Network Rules',
  'legality': 'Legality'
}

export const useLinking = () => {
  const store = useStores()
  const { linkingHandled, setLinkingHandled, resetHandleLinking } = store.AppStateStore
  useEffect(() => {
    const handleURL = (url: string | null, linkingHandled) => {
      if (url) {
        const regex = /https:\/\/www\.pokerbaazi\.com\/([\w-]+)\/?([\w-]+)?$/
        const match = url.match(regex)
        let pageName = ''
        if (match?.[2]) {
          pageName = headerNames[match[2]] // if nested pages exist
        } else if (match?.[1]) {
          pageName = headerNames[match[1]]
        }
        const appURL = `${url}?type=app`
        const isBrowserScreen = store.NavigationState.currentRouteName === 'BrowserView' || store.NavigationState.currentRouteName === 'GuestBrowserView'
        const urlExists = (match?.[2] && (match?.[2] in headerNames)) || (match?.[1] && (match?.[1] in headerNames))

        if (urlExists){
          if (!linkingHandled || isBrowserScreen){
            deeplinkNavigate({
              redirectionType: REDIRECTION_TYPE.WEBLINK,
              redirectionParams: {
                redirectionUrl: appURL,
                browserRedirection: 'internal',
                showHeader: '1',
                browserHeaderName: pageName
              }
            })
            // define flag = true for linking
            setLinkingHandled(true)
          }
        } else {
          if (isBrowserScreen){
            RootNavigation.goBack()
          }
        }
      }
    }
    // Handle the initial URL when the app is launched
    const handleInitialURL = async () => {
      const url = await Linking.getInitialURL()
      handleURL(url, store.AppStateStore.linkingHandled )
    }
    // Listen to URL changes when the app is already open
    const urlListener = (event: { url: string }) => {
      resetHandleLinking()
      handleURL(event?.url, store.AppStateStore.linkingHandled)
    }

    handleInitialURL()

    // Add event listener for when the app is in the background
    const subscription = Linking.addEventListener('url', urlListener)

    return () => {
      subscription?.remove()
    }
  }, []) /* add flag in dependency */
}