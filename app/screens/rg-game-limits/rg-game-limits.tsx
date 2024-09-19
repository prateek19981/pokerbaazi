import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, OtpDialogRg, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { RgGameLimitsTopNavigator } from '../../navigation/rg-game-limits-navigator'
import { makeStyles } from './rg-game-limits.styles'
import LimitChangeCard from '../responsible-gaming/components/limit-change-card/limit-change-card'
import { CooldownModal } from '../responsible-gaming/components/cooldown-modal'
import { PLAYER_CATEGORY_MAP, TABLE_LIMIT_TYPE } from '@constants'
import { getImage } from '@assets'
import RgInfoModal from '../responsible-gaming/components/rg-info-modal/rg-info-modal'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useNavigation } from '@react-navigation/native'

const screenId = 'ResponsibleGaming.GameLimit'

export const RgGameLimits: React.FunctionComponent = observer(({route}) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const { tableLimitChangesScreen, cooldownModalVisibleScreen } = store.ResponsibleGamingStore.TableLimitStore

  const isCashGameScreenFocusedForCooldown = cooldownModalVisibleScreen === TABLE_LIMIT_TYPE.CASH
  const showCooldownModal = cooldownModalVisibleScreen !== ''
  const isCashGameLimitScreenFocusedForOtp = tableLimitChangesScreen === TABLE_LIMIT_TYPE.CASH
  const showOtpDialogue = tableLimitChangesScreen !== ''

  const { selectedOption, defaultOption, playerCategory } = isCashGameLimitScreenFocusedForOtp ? store.ResponsibleGamingStore.TableLimitStore.CashLimitStore : store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore

  const { rgConfig } = store.AppStaticConfigStore

  let coolingPeriod
  if (Object.keys(PLAYER_CATEGORY_MAP).includes(playerCategory)) {
    const userLimitConfig = rgConfig[PLAYER_CATEGORY_MAP[playerCategory]]
    coolingPeriod = isCashGameLimitScreenFocusedForOtp ? userLimitConfig?.cashCoolingPeriod : userLimitConfig?.ofcCoolingPeriod
  }

  const [isRenderedOtpDialogue, setIsRenderedOtpDialogue] = useState(showOtpDialogue)
  const [isCooldownModalVisible, setIsCooldownModalVisible] = useState(false)
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)

  const { cooldownDate, updateCooldownDate } = isCashGameScreenFocusedForCooldown ? store.ResponsibleGamingStore.TableLimitStore.CashLimitStore : store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore
  const handleTimerEnd = (): void => updateCooldownDate('')

  useEffect(() => {
    if (showOtpDialogue) {
      setIsRenderedOtpDialogue(true)
    } else {
      setTimeout(() => {
        setIsRenderedOtpDialogue(false)
      }, 250)
    }
  }, [tableLimitChangesScreen])

  useEffect(() => {
    if (showCooldownModal) {
      setIsCooldownModalVisible(true)
    } else {
      setTimeout(() => {
        setIsCooldownModalVisible(false)
      }, 250)
    }
  }, [cooldownModalVisibleScreen])

  const openRgInfoModal = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_HEADER_INFO_ICON_CLICKED, store.AuthStore, { source: 'rg-game-limits' })
    setIsInfoModalVisible(true)
  }

  const closeCooldownModal = (): void => {
    store.ResponsibleGamingStore.TableLimitStore.setCooldownModalVisibleScreen('')
  }

  const onSubmitOtp = async (otp: string): Promise<{ errorMessage?: string; error: boolean }> => {
    if (isCashGameLimitScreenFocusedForOtp) {
      return await store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.postCashLimitData(screenId, otp)
    } else {
      return await store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore.postOFCLimitData(screenId, otp)
    }
  }

  const showCooldownPeriodText = selectedOption.value > defaultOption.value && !!coolingPeriod

  const { goBackRoute, goBackRouteParams } = route?.params || {}

  const navigation = useNavigation()
  const onBackButtonPress = React.useCallback(() => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    }
    navigation.goBack()
  }, [goBackRoute, goBackRouteParams, navigation])

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader
        title={'Cash Table Limits'}
        onBackButtonPress={onBackButtonPress}
        rightComponent={
          <CustomTouchableOpacity onPress={openRgInfoModal}>
            <CustomImage style={styles.HeaderIcon} source={getImage('rg_info_icon')} />
          </CustomTouchableOpacity>
        }
      />
      <RgGameLimitsTopNavigator />
      {isRenderedOtpDialogue && (
        <OtpDialogRg
          screenId='rg-game-limits'
          title={'Confirm Limit Changes'}
          isVisible={showOtpDialogue}
          onModalHide={() => {
            store.ResponsibleGamingStore.TableLimitStore.setTableLimitChangesScreen('')
            setTimeout(() => {
              setIsRenderedOtpDialogue(false)
            }, 250)
          }}
          placeHolders={{
            heading: isCashGameLimitScreenFocusedForOtp ? 'Cash Limit Changed Successfully' : 'OFP Game Limit Changed Successfully'
          }}
          limitChangesComponent={
            <>
              <CustomText style={styles.BodyText}>
                {`You have made the following changes to your ${isCashGameLimitScreenFocusedForOtp ? 'cash' : 'OFP'} game limit. To proceed confirm via OTP.`}
              </CustomText>
              <LimitChangeCard
                title={isCashGameLimitScreenFocusedForOtp ? 'Cash Game Limit' : 'OFP Game Limit'}
                oldLimit={defaultOption.label}
                newLimit={selectedOption.label}
                containerStyle={!showCooldownPeriodText && styles.MarginBottomZero}
              />
              {showCooldownPeriodText && <CustomView style={styles.RowCenter}>
                <CustomImage style={styles.InfoIcon} source={getImage('rg_info_icon')} tintColor={colors.palette.gre7A7} />
                <CustomText style={styles.BodyText}>{`A cooldown period of ${coolingPeriod} days will be enabled once you confirm the changes.`}</CustomText>
              </CustomView>}
            </>
          }
          submitOtp={onSubmitOtp}
        />
      )}
      {isCooldownModalVisible && <CooldownModal
        isVisible={showCooldownModal}
        onModalHide={closeCooldownModal}
        cooldownDate={cooldownDate}
        timerEndHandler={handleTimerEnd}
      />}
      <RgInfoModal
        headerImage={getImage('cash_limit_logo')}
        title="Cash Table Limits"
        subTitle="Cash Table Limit lets you set a maximum stake preference, ensuring you only play within your chosen limits."
        isVisible={isInfoModalVisible}
        onModalHide={() => setIsInfoModalVisible(false)}
      />
    </CustomView>
  )
})
