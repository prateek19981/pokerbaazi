import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { OFC_LISTING_SCREENS, TOURNEY_LISTING_SCREENS } from '@constants'
import { images } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'

import { CustomFastText, CustomImage, CustomTouchableOpacity } from '../custom-native-components'

import { styles } from './oge-authorization.styles'

export interface IOGEAuthorizationProps {
  isOFC: boolean
}

const defaultBlockerMessage = 'Unstable network. Trying to reconnect...'
const SCREENS = [...TOURNEY_LISTING_SCREENS]
const OFC_SCREENS = [...OFC_LISTING_SCREENS]

const AuthorizationComponent = observer((props: IOGEAuthorizationProps) => {

  const { isOFC } = props
  const store = useStores()

  const lobbyConnector = isOFC ? store.lobbyConnectorOFC : store.lobbyConnector
  const checkGameSession = isOFC ? store.AuthStore.checkGameSessionOGEOFC : store.AuthStore.checkGameSessionOGE
  const loginError = isOFC ? store.AuthStore.ogeOFCLoginError : store.AuthStore.ogeLoginError
  const isAllowedScreen = (isOFC ? OFC_SCREENS : SCREENS).includes(store.NavigationState.currentRouteName)
  const isLobbyConnectionInProgress = isOFC ? store.isLobbyOfcConnectionInProgress : store.isLobbyConnectionInProgress

  const [isDisconnected, setIsDisconnected] = useState(false)

  const onRetry = useRef(async () => {
    await store.AuthStore.authenticateOGE(isOFC, false)
  }).current

  const show = useRef(() => setIsDisconnected(true)).current

  const hide = useRef(() => setIsDisconnected(false)).current

  useEffect(() => {
    if (checkGameSession) {
      store.AuthStore.authenticateOGE(isOFC, true)
    }
  }, [checkGameSession])

  useEffect(() => {
    if (lobbyConnector) {
      lobbyConnector.on('connected', hide)
      lobbyConnector.on('disconnect', show)
      lobbyConnector.isConnected && hide()
    }

    return () => {
      if (lobbyConnector) {
        lobbyConnector.off('connected', hide)
        lobbyConnector.off('disconnect', show)
      }
    }
  }, [lobbyConnector])

  useEffect(() => {
    if (!isAllowedScreen) {
      const setLoginError = isOFC ? store.AuthStore.setOGEOFCLoginError : store.AuthStore.setOGELoginError
      setLoginError(false, "")
    }
  }, [isAllowedScreen])

  return useMemo(() => {
    return isAllowedScreen && (isDisconnected || loginError.isError) ? (
      <View style={styles.Container}>
        <View style={styles.LottieTextContainer}>
          <CustomImage source={images.image_no_internet_icon} style={styles.NoConnectionImage} />
          <CustomFastText style={styles.BlockerMessage}>{isLobbyConnectionInProgress ? "Reconnecting..." : (loginError.isError ? loginError.errorMessage : defaultBlockerMessage)}</CustomFastText>
        </View>
        {loginError.isError
          ? (
              <CustomTouchableOpacity disabled={isLobbyConnectionInProgress} onPress={onRetry} style={styles.ButtonContainerSecondary}>
                {isLobbyConnectionInProgress
                  ? <ActivityIndicator size={'small'} color={colors.palette.white} />
                  : <CustomFastText style={styles.ButtonText}>{'RETRY'}</CustomFastText>
                }
              </CustomTouchableOpacity>
            )
          : <ActivityIndicator color={colors.palette.white} style={styles.ActivityIndicator} size={'small'} />
        }
      </View>
    ) : null
  }, [isDisconnected, isAllowedScreen, loginError, isLobbyConnectionInProgress])

})

export const OGEAuthorizationComponent = () => {
  return (
    <>
      <AuthorizationComponent isOFC={true} />
      <AuthorizationComponent isOFC={false} />
    </>
  )
}

export const OGEAuthorization = memo(OGEAuthorizationComponent)
