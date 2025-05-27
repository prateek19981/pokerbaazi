import 'react-native-reanimated'
import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppState, AppStateStatus, LogBox } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import * as ReactScreens from 'react-native-screens'
import { observer } from 'mobx-react-lite'
import { activateKeepAwakeAsync } from 'expo-keep-awake'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { PortalProvider } from '@gorhom/portal'

import { CustomSafeAreaAssets, FloatingVideo, OutageNudge, Toaster } from '@components'
import { RootNavigator } from '@navigation'
import { initStore, RootStore, RootStoreProvider, StoreRef } from '@models'
import {
  AudioPlayer,
  Biometrics,
  Device,
  getAppInstanceId,
  handleNotification,
  handleNotificationClicked,
  RootNavigation,
  Storage,
  RequestTrace,
  getUnixTimeStamp,
  deepMergeObjects
} from '@utils'
import {
  ApiService,
  ApolloProvider,
  apolloClient,
  addNotificationListener,
  CleverTap,
  initFirebaseMessaging,
  Logger,
  startNetworkLogging,
  ErrorHandler,
  ConnectorService,
  getNewFirebaseToken,
  getDecodedTokenResult,
  Datadog
} from '@services'
import { config } from '@config'
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet'
import * as ExpoFileSystem from 'expo-file-system'
import { DatadogWrapper, getScreen } from '@screens'
import ErrorBoundary from './screens/error-boundary/error-boundary'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { colors } from '@theme'

const queryClient = new QueryClient()

ReactScreens.enableScreens()
const GestureRootViewStyle = { flex: 1, backgroundColor: colors.palette.black00 }

interface AppProps {
  UIApplicationLaunchOptionsRemoteNotificationKey?: { data: string }
}

// `new NativeEventEmitter()` was called with a non-null argument without the required `addListener` method.
// react-native-sound, hyper-sdk-react, TrueCallerAuthPackage
// https://stackoverflow.com/questions/69538962/new-nativeeventemitter-was-called-with-a-non-null-argument-without-the-requir
LogBox.ignoreLogs([
  'device_result_state',
  'new NativeEventEmitter',
  'Non-serializable values were found in the navigation state',
  'POP_TO_TOP',
  'firebase.perf.HttpMetric'
])

let NetworkLogsComponent = null

const App: FunctionComponent<AppProps> = observer((props: AppProps) => {
  const [canRenderApp, setCanRenderApp] = useState(false) // #1 - Set true to trigger app JSX rendering (everything).

  const rootStoreRef = useRef<RootStore>(null)
  const appStateRef = useRef(AppState.currentState)

  const appStateListener = useRef((nextAppState: AppStateStatus) => {
    if (!StoreRef.store) return
    const appState = appStateRef.current
    if (appState !== 'active' && nextAppState === 'active') {
      // MAXIMIZE
      StoreRef.store.setAppMinimized(false)
    } else if (['unknown', 'active'].includes(appState) && nextAppState !== 'active') {
      // MINIMIZE
      AudioPlayer.stopAllAudio()
      StoreRef.store.setAppMinimized(true)
    }
    appStateRef.current = nextAppState
  }).current

  const appNotificationListener = useRef((remoteMessage: ObjectType) => {
    handleNotification(remoteMessage)
  }).current

  const logout = (): Promise<void> | void => StoreRef.store?.logout()

  const appInitialize = async (): Promise<void> => {
    Storage.init({ securely: Device.isProd, logger: Logger })
    StoreRef.store = rootStoreRef.current = await initStore()

    if (!Device.isRelease && StoreRef.store.DebuggerStore.networkLoggingEnabled) {
      startNetworkLogging({ forceEnable: true })
    }

    Logger.setEnableLogs(StoreRef.store.DebuggerStore.logsEnabled)

    initFirebaseMessaging(StoreRef.store.AuthStore.updateFirebaseDeviceToken, handleNotificationClicked)
    addNotificationListener(appNotificationListener)

    AppState.addEventListener('change', appStateListener)
    CleverTap.init()
    CleverTap.addNotificationClickedListener(handleNotificationClicked)
    CleverTap.addInAppNotificationClickedListener(handleNotificationClicked)
    Biometrics.initBiometrics(true)
    Logger.init({ errorHandler: ErrorHandler, isRelease: Device.isRelease })

    const apiLogger = {
      log: (message: string): void => {
        ErrorHandler.addBreadcrumb(message)
      },
      error: (message: string): void => {
        Logger.error(message, new Error(message))
      },
      onRequest: (request: APIRequest): void => {
        try {
          const requestUrlWithoutQuery = RequestTrace.getRequestUrlFromRequestInterceptor(request?.baseURL, request?.url)
          const requestTrace = RequestTrace.startNetworkTrace(requestUrlWithoutQuery, request.method?.toLocaleUpperCase?.())
          request.metadata = { requestTrace }
        } catch (error) {
          ErrorHandler.addBreadcrumb(`App::onRequest url:${request.baseURL} - error: ${error.message}`)
        }
      },
      onResponse: (response: APIResponse): void => {
        try {
          const extraParams = {
            metadata: true,
            appType: Device.appType,
            userName: StoreRef.store?.AuthStore?.userNickname ?? '',
            buildType: Device.buildType,
            errorMessage: response?.data?.errMessage ?? ''
          }
          const responseAttributes = {
            status: Number(response?.status) || 500,
            errorCode: Number(response?.data?.errCode) || null,
            extraParams: JSON.stringify(extraParams)
          }
          const { requestTrace } = response?.config?.metadata || {}
          if (requestTrace) {
            RequestTrace.stopNetworkTrace(requestTrace, responseAttributes)
          }
        } catch (error) {
          ErrorHandler.addBreadcrumb(`App::onResponse url:${response.config.baseURL} - error: ${error.message}`)
        }
      }
    }

    ApiService.getInstance().init({
      configType: Device.isProd ? 'prod' : 'qa',
      config,
      commonRequestParams: { app_instance_id: await getAppInstanceId(), app_type: Device.appType },
      logger: apiLogger,
      getDecodedToken: getDecodedTokenResult,
      getNewIdToken: getNewFirebaseToken
    })
    ApiService.getInstance().logoutHandler(logout)

    const FileSystem = {
      writeAsStringAsync: (fileUri, contents, options) => ExpoFileSystem.writeAsStringAsync(fileUri, contents, options),
      documentDirectory: ExpoFileSystem.documentDirectory
    }

    // External packages required for Connector Services
    ConnectorService.init({ config, Logger, ErrorHandler, FileSystem, Device, getUnixTimeStamp, deepMergeObjects })

    setCanRenderApp(true)

    Datadog.init()
  }

  useEffect(() => {
    ;(async (): Promise<void> => {
      activateKeepAwakeAsync('PokerBaazi')
      // Very basic app initialization, preloads fonts, icons, sounds, images and services
      await appInitialize()
      // For handling CleverTap Notification when ios app is in killed state
      if (props.UIApplicationLaunchOptionsRemoteNotificationKey) {
        await Storage.save('IOS_NOTIFICATION', props.UIApplicationLaunchOptionsRemoteNotificationKey.data, false)
      }
    })()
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

  const onReady = useCallback((): void => {
    Datadog.startTracking(RootNavigation.current)
  }, [])

  return useMemo(() => {
    // Before we show the app, we have to wait for our state to be ready. In the meantime, don't render anything.
    if (!canRenderApp) return null

    // On Android we use immersive mode, where action bar won't show. Variable initialWindowMetrics knows nothing about immersive mode and still thinks action bar is there. So, we help it improve.
    if (Device.isAndroid) {
      CustomSafeAreaAssets.initialWindowMetrics?.insets && (CustomSafeAreaAssets.initialWindowMetrics.insets.bottom = 0)
    }

    return (
      <DatadogWrapper>
        <ErrorBoundary>
          <GestureHandlerRootView style={GestureRootViewStyle}>
            <ApolloProvider client={apolloClient}>
              <RootStoreProvider value={StoreRef.store}>
                {/* Uncomment to support dark theme */}
                {/* <CustomThemeProvider> */}
                <QueryClientProvider client={queryClient}>
                  <BottomSheetModalProvider>
                    <CustomSafeAreaAssets.SafeAreaProvider initialMetrics={CustomSafeAreaAssets.initialWindowMetrics}>
                      <PortalProvider>
                        <NavigationContainer
                          ref={RootNavigation}
                          onStateChange={StoreRef.store?.onNavStateChange}
                          onReady={onReady}>
                          <RootNavigator />
                        </NavigationContainer>
                      </PortalProvider>
                      <Toaster />
                      {NetworkLogs}
                      <OutageNudge />
                      <FloatingVideo />
                    </CustomSafeAreaAssets.SafeAreaProvider>
                  </BottomSheetModalProvider>
                </QueryClientProvider>
                {/* </CustomThemeProvider> */}
              </RootStoreProvider>
            </ApolloProvider>
          </GestureHandlerRootView>
        </ErrorBoundary>
      </DatadogWrapper>
    )
  }, [canRenderApp])
})

App.displayName = 'App'
export default App
