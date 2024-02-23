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
  const { checkGameSession, ogeLoginError } = store.AuthStore
  const lobbyConnector = isOFC ? store.lobbyConnectorOFC : store.lobbyConnector

  const screens = isOFC ? OFC_SCREENS : SCREENS

  const [isBlockerVisible, setIsBlockerVisible] = useState<boolean>(false)
  const [isRetrying, setIsRetrying] = useState(false)

  const onRetry = useRef(async () => {
    setIsRetrying(true)
    if (isOFC) {
      await store.AuthStore.connectMainOFCLobbyOGE()
    } else {
      await store.AuthStore.checkSessionAndLocation()
    }
    setIsRetrying(false)
  }).current

  const show = useRef(() => setIsBlockerVisible(true)).current

  const hide = useRef(() => setIsBlockerVisible(false)).current

  useEffect(() => {
    if (checkGameSession && !isOFC) {
      store.AuthStore.checkSessionAndLocation()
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

  return useMemo(() => {
    return (isBlockerVisible || ogeLoginError.isError) && screens.includes(store.NavigationState.currentRouteName) ? (
      <View style={styles.Container}>
        <View style={styles.LottieTextContainer}>
          <CustomImage source={images.image_no_internet_icon} style={styles.NoConnectionImage} />
          <CustomFastText style={styles.BlockerMessage}>{ogeLoginError.isError ? ogeLoginError.errorMessage : defaultBlockerMessage}</CustomFastText>
        </View>
        {ogeLoginError.isError
          ? (
              <CustomTouchableOpacity disabled={isRetrying} onPress={onRetry} style={styles.ButtonContainerSecondary}>
                {isRetrying
                  ? <ActivityIndicator size={'small'} color={colors.palette.white} />
                  : <CustomFastText style={styles.ButtonText}>{'RETRY'}</CustomFastText>
                }
              </CustomTouchableOpacity>
            )
          : <ActivityIndicator color={colors.palette.white} style={styles.ActivityIndicator} size={'small'} />
        }
      </View>
    ) : null
  }, [isBlockerVisible, store.NavigationState.currentRouteName, ogeLoginError, isRetrying])

})

export const OGEAuthorizationComponent = () => {
  return (
    <>
      <AuthorizationComponent isOFC={true}/>
      <AuthorizationComponent isOFC={false}/>
    </>
  )
}

export const OGEAuthorization = memo(OGEAuthorizationComponent)
