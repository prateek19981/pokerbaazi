import 'react-native-reanimated'
import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from 'react'
import { AppState, AppStateStatus, LogBox } from 'react-native'
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native'
import * as ReactScreens from 'react-native-screens'
import { observer } from 'mobx-react-lite'
import { useKeepAwake } from 'expo-keep-awake'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { PortalProvider } from '@gorhom/portal'

import { CustomSafeAreaAssets, FloatingVideo, OutageNudge, Toaster } from '@components'
import { RootNavigator } from '@navigation'
import { initStore, RootStore, RootStoreProvider } from '@models'
import { Biometrics, Device, getAppInstanceId, handleNotification, handleNotificationClicked, PACK_VERSION, setRootNavigation, Storage, RequestTrace, getUnixTimeStamp, TraceUtils } from '@utils'
import { ApiService, addNotificationListener, CleverTap, initFirebaseMessaging, Logger, startNetworkLogging, ErrorHandler, ConnectorService } from '@services'
import { config } from '@config'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import * as RNFS from 'react-native-fs'
import FirebasePerf from '@react-native-firebase/perf'
import { ENV } from './constants/connector.constants'
import Crashlytics from '@react-native-firebase/crashlytics'
import { getScreen } from '@screens'

ReactScreens.enableScreens()
const GestureRootViewStyle = { flex: 1 }

interface AppProps {
  UIApplicationLaunchOptionsRemoteNotificationKey?: any
}

// `new NativeEventEmitter()` was called with a non-null argument without the required `addListener` method.
// react-native-sound, hyper-sdk-react, TrueCallerAuthPackage
// https://stackoverflow.com/questions/69538962/new-nativeeventemitter-was-called-with-a-non-null-argument-without-the-requir
LogBox.ignoreLogs([
  'new NativeEventEmitter',
  'Non-serializable values were found in the navigation state',
  'POP_TO_TOP',
  'firebase.perf.HttpMetric'
])

let NetworkLogsComponent = null

const App: FunctionComponent<AppProps> = observer((props: AppProps) => {

  const [canRenderApp, setCanRenderApp] = useState(false) // #1 - Set true to trigger app JSX rendering (everything).

  const appNavRef = useRef<NavigationContainerRef<any>>()
  const rootStoreRef = useRef<RootStore>(null)
  const appStateRef = useRef(AppState.currentState)

  let store = rootStoreRef.current

  setRootNavigation(appNavRef)
  // useBackButtonHandler(appNavRef, canExit)
  useKeepAwake('PokerBaazi', { suppressDeactivateWarnings: true })

  const appStateListener = useRef(async (nextAppState: AppStateStatus) => {
    if (!store) return
    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active') { // MAXIMIZE
      await store.setAppMinimized(false)
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') { // MINIMIZE
      await store.setAppMinimized(true)
    }
    appStateRef.current = nextAppState
  }).current

  const appNotificationListener = useRef((remoteMessage) => {
    handleNotification(remoteMessage, store)
  }).current

  const onNotificationClickedListener = useRef((remoteMessage) => {
    handleNotificationClicked(remoteMessage, store, appNavRef.current)
  }).current
  const logout = async () => {
    await store.logout()
  }

  const getCommonRequestPayload = async () => {
    const appInstanceId = await getAppInstanceId()
    return { app_instance_id: appInstanceId, app_type: Device.appType }
  }

  const appInitialize = async () => {
    Storage.init({ securely: Device.isProd, logger: Logger })
    store = rootStoreRef.current = await initStore()
    ErrorHandler.init({ logger: Logger, isRelease: Device.isRelease })

    if (!Device.isRelease && store.DebuggerStore.networkLoggingEnabled) {
      startNetworkLogging({ forceEnable: true })
    }

    Logger.setEnableLogs(store.DebuggerStore.logsEnabled)

    initFirebaseMessaging(store.AuthStore.updateFirebaseDeviceToken, onNotificationClickedListener)
    addNotificationListener(appNotificationListener)

    AppState.addEventListener('change', appStateListener)
    CleverTap.init()
    CleverTap.addNotificationClickedListener(onNotificationClickedListener)
    CleverTap.addInAppNotificationClickedListener(onNotificationClickedListener)
    Biometrics.initBiometrics(true)
    Logger.init()
    const commonRequestParams = await getCommonRequestPayload()

    const apiLogger = {
      log: (message: string) => {
        ErrorHandler.addBreadcrumb(message)
      },
      error: (message) => {
        ErrorHandler.log(message)
      },
      onRequest: (request) => {
        try {
          const requestUrlWithoutQuery = RequestTrace.getRequestUrlFromRequestInterceptor(request?.baseURL, request?.url)
          const userAttributes = {
            userId: store?.AuthStore?.userId ?? '',
            packVersion: PACK_VERSION ?? '',
          }
          const requestTrace = RequestTrace.startNetworkTrace(requestUrlWithoutQuery, request.method.toUpperCase(), userAttributes)
          request.metadata = { requestTrace }
        } catch (e) {
          ErrorHandler.log(e.message)
        }
      },
      onResponse: (response) => {
        try {
          const extraParams = {
            metadata: true,
            appType: String(Device.appType) ?? '',
            userName: store?.AuthStore?.userNickname ?? '',
            buildType: Device.buildType ?? '',
            errorMessage: response?.data?.errMessage ?? '',
          }
          const responseAttributes = {
            status: parseInt(response?.status) || 500,
            errorCode: parseInt(response?.data?.errCode) || null,
            extraParams: JSON.stringify(extraParams),
          }
          const { requestTrace } = response.config.metadata
          RequestTrace.endNetworkTrace(requestTrace, responseAttributes)
        } catch (e) {
          ErrorHandler.log(e.message)
        }
      },
    }
    ApiService.getInstance().init({ configType: Device.isProd ? 'prod' : 'qa', config, commonRequestParams, logger: apiLogger })
    ApiService.getInstance().logoutHandler(logout)

    // External packages required for Connector Services
    const connectorUtils = { Logger, FirebasePerf, RNFS, Device, Crashlytics, getUnixTimeStamp }
    ConnectorService.getInstance().init({ configType: Device.isProd ? ENV.PROD : ENV.QA, config, ...connectorUtils })

    setCanRenderApp(true)

  }

  useEffect(() => {
    (async () => {
      // Very basic app initialization, preloads fonts, icons, sounds, images and services
      TraceUtils.stopAppLoadTrace()
      TraceUtils.startAppInitTrace()
      await appInitialize()
      TraceUtils.stopAppInitTrace()

      // For handling CleverTap Notification when ios app is in killed state
      if (props.UIApplicationLaunchOptionsRemoteNotificationKey) {
        await Storage.save('IOS_NOTIFICATION', props.UIApplicationLaunchOptionsRemoteNotificationKey.data, false)
      }
    })()

    return () => {
      CleverTap.removeNotificationClickedListener()
    }
  }, [])

  const NetworkLogs = useMemo(() => {
    if (!Device.isRelease) {
      if (NetworkLogsComponent === null) {
        NetworkLogsComponent = getScreen('NetworkLogs')
      }
      return <NetworkLogsComponent />
    }
    return null
  }, [])

  return useMemo(() => {

    // Before we show the app, we have to wait for our state to be ready. In the meantime, don't render anything.
    if (!canRenderApp) return null

    // On Android we use immersive mode, where action bar won't show. Variable initialWindowMetrics knows nothing about immersive mode and still thinks action bar is there. So, we help it improve.
    if (Device.isAndroid) {
      CustomSafeAreaAssets.initialWindowMetrics?.insets && (CustomSafeAreaAssets.initialWindowMetrics.insets.bottom = 0)
    }

    return (
      <GestureHandlerRootView style={GestureRootViewStyle}>
        <RootStoreProvider value={store}>
          {/* Uncomment to support dark theme */}
          {/* <CustomThemeProvider> */}
            <BottomSheetModalProvider>
              <CustomSafeAreaAssets.SafeAreaProvider initialMetrics={CustomSafeAreaAssets.initialWindowMetrics}>
                <PortalProvider>
                  <NavigationContainer ref={appNavRef} onStateChange={store.onNavStateChange}>
                    <RootNavigator />
                  </NavigationContainer>
                </PortalProvider>
                <Toaster navigationRef={appNavRef} />
                {NetworkLogs}
                <OutageNudge navigationRef={appNavRef} />
                <FloatingVideo />
              </CustomSafeAreaAssets.SafeAreaProvider>
            </BottomSheetModalProvider>
          {/* </CustomThemeProvider> */}
        </RootStoreProvider>
      </GestureHandlerRootView>
    )
  }, [canRenderApp])
})

export default App
