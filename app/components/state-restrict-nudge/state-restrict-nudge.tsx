import React, { useEffect, useRef } from 'react'
import { AppState, ViewStyle } from 'react-native'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomFastText, CustomPressable, CustomView } from '../custom-native-components'
import { makeStyles } from './state-restrict-nudge.styles'
import { useStores } from '@models'
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions'
import Geolocation from '@react-native-community/geolocation'
import { Logger } from '@services'
import { AppLifecycle } from 'react-native-applifecycle'
import { Device } from '@utils'

interface Props {
  title?: string
  subTitle?: string
  isDark?: boolean
  isRestricted?: boolean
  style?: ViewStyle
}

export const StateRestrictNudge: React.FC<Props> = (props) => {
  const { title, subTitle, isDark, style, isRestricted } = props
  const styles = makeStyles(isDark, isRestricted)
  const store = useStores()
  const { locationPermissionBlocked, isLocationRequired } = store.AuthStore
  const appState = useRef(AppState.currentState)

  const onOpenSettingPress = useRef(() => {
    openSettings()
  }).current

  const getLatLong = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        store.AuthStore.setLatLongOnTheServer(latitude, longitude)
      },
      (error) => {
        Logger.log(`Location::checkLocationAndGetLatLong - Error getting position: ${error}`)
      },
      { enableHighAccuracy: false, timeout: 10000 }
    )
  }

  useEffect(() => {
    const subscription = AppLifecycle.addEventListener('change', (nextAppState) => {
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        const checkForLocationPermissionAfterForeGround = async () => {
          const permission = Device.isAndroid ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          const result = await check(permission)
          if (result === RESULTS.GRANTED) {
            getLatLong()
          } else if (result === RESULTS.DENIED) {
            const checkAgain = await request(permission)
            if (checkAgain === RESULTS.GRANTED) {
              getLatLong()
            }
          }
        }
        if (isLocationRequired) {
          checkForLocationPermissionAfterForeGround()
        }
      }
      appState.current = nextAppState
    })
    return (): void => {
      subscription.remove()
    }
  }, [])

  return (
    <CustomView style={[styles.Container, style]}>
      <CustomLinearGradient useAngle angle={90} colors={styles.ContainerGradient} style={styles.InfoContainer}>
        <CustomLinearGradient  useAngle angle={90} colors={styles.SubContainerGradient} style={styles.InfoSubContainer}>
          <CustomFastText style={styles.Exclaimation}>!</CustomFastText>
        </CustomLinearGradient>
      </CustomLinearGradient>

      <CustomView style={styles.TitleContainer}>
        {title ? <CustomFastText style={styles.Title}>{title}</CustomFastText> : null}
        {subTitle ? <CustomFastText style={styles.SubTitle}>{subTitle}</CustomFastText> : null}
        {locationPermissionBlocked && <CustomView style={styles.OpenSettingTextContainer}>
          <CustomFastText style={styles.OpenSettingText}>{'For accurate tracking enable location in'}</CustomFastText>
          <CustomPressable hitSlop={20} onPress={onOpenSettingPress}>
            <CustomFastText style={styles.OpenSettingTextHighLighted}>{'settings'}</CustomFastText>
          </CustomPressable>
        </CustomView>}
      </CustomView>
    </CustomView>
  )
}
