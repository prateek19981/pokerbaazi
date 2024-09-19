import React, { FunctionComponent, useCallback, useState } from 'react'

import { CustomImage, CustomPicker, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { colors } from '@theme'
import { Device, openResponsibleGamingTermsAndConditions, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { getImage } from '@assets'
import { RESPONSIBLE_GAMING_URL_CONSTANTS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { TouchableWithoutFeedback } from 'react-native'
import RgTimer from '../../../responsible-gaming/components/rg-timer/rg-timer'
import { makeStyles } from './game-limit.styles'
import { StoreRef } from '@models'

const DEFAULT_OPTION = { label: 'Max Stakes', value: 'default', color: colors.palette.grey57 }

interface RgGameLimitProps {
  onValueChange: (value, itemIndex) => void
  onSetLimit: FunctionType
  selectedOption: { value: string; label: string }
  defaultOption: { value: string; label: string }
  isKycDone: boolean
  items: Array<{ value: string; label: string }>
  isUserInCooldown: boolean
  onClickCooldownInfo: FunctionType
  cooldownDate: string
  handleTimerEnd: FunctionType
}

export const RgGameLimit: FunctionComponent<RgGameLimitProps> = (props) => {
  const styles = makeStyles(colors)

  const navigation = useNavigation()

  const { onValueChange, onSetLimit, selectedOption, defaultOption, isKycDone, items, isUserInCooldown, onClickCooldownInfo, cooldownDate, handleTimerEnd } = props

  const [show, setShow] = useState(false)

  const navigateToKyc = useCallback(() => {
    trackEventCleverTap(TRACK_EVENTS.RG_KYC_COMPLETE_CLICKED, StoreRef.store.AuthStore, { source: 'rg-game-limits' })
    navigation.navigate('DrawerKycWrapper')
  }, [])

  const openTermsAndConditions = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_TERMS_CONDITION_CLICKED, StoreRef.store.AuthStore, { source: 'rg-game-limits' })
    openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.tableLimit, navigation)
  }

  const renderKycMessage: React.FC = () => {
    if (isKycDone || selectedOption.value <= defaultOption.value) return null
    return (
      <CustomView style={styles.KycMessageContainer}>
        <CustomView style={styles.TriangleContainer}>
          <CustomView style={styles.Triangle}/>
          <CustomView style={styles.TriangleInside}/>
        </CustomView>
        <CustomView style={styles.ErrorContainer}>
          <CustomView style={styles.Flex}>
            <CustomText style={styles.ErrorHeading}>
              {'Do KYC to increase limits'}
            </CustomText>
          </CustomView>
          <CustomTouchableOpacity onPress={navigateToKyc} style={styles.Row} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <CustomText style={styles.ErrorActionText}>{'Complete KYC'}</CustomText>
            <Icon name={'table-arrow-up'} size={12} color={colors.palette.blueF7} style={styles.RightIcon} />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    )
  }

  const renderCooldownPeriod: React.FC = () => {
    if (!isUserInCooldown) return null
    return (
      <CustomView style={styles.CooldownRow}>
        <CustomText style={styles.CooldownText}>
          {'Cooldown Period'}
        </CustomText>
        <CustomTouchableOpacity onPress={onClickCooldownInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <CustomImage style={styles.CooldownIcon} source={getImage('rg_info_icon')} tintColor={colors.palette.grey646} />
        </CustomTouchableOpacity>
        <CustomView style={styles.TimerView}>
          <RgTimer cooldownDate={cooldownDate} timerEndHandler={handleTimerEnd} screenId="DepositLimit" />
        </CustomView>
      </CustomView>
    )
  }

  const isButtonDisabled = defaultOption.value === selectedOption.value || (!isKycDone &&  selectedOption.value > defaultOption.value)

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.CardView}>
        <CustomText style={styles.Heading}>{'Select Stake'}</CustomText>
        <TouchableWithoutFeedback onPress={() => items.length && !isUserInCooldown && setShow(true)}>
          <CustomView style={[styles.PickerView, isUserInCooldown && styles.CooldownPickerView]}>
            <CustomText style={styles.InputAndroidPicker}>{selectedOption.label || DEFAULT_OPTION.label}</CustomText>
            <Icon name={'table-arrow-down'} size={12} color={colors.palette.grey646} />
          </CustomView>
        </TouchableWithoutFeedback>
        {renderKycMessage()}
        {renderCooldownPeriod()}
        <CustomTouchableOpacity
          disabled={isButtonDisabled}
          onPress={onSetLimit}
          style={[styles.Button, isButtonDisabled && styles.DisableButton]}
        >
          <CustomText style={styles.ButtonText}>Set Limit</CustomText>
        </CustomTouchableOpacity>
        <CustomText style={styles.FooterText}>
          By clicking set limit, I confirm the change in my stake preferences and I acknowledge that I am 18 years of age or older and agree
          to
          <CustomText
            style={styles.TermsText}
            onPress={openTermsAndConditions}
            suppressHighlighting={true}
          >
            {' '}
            PokerBaazi’s Terms & Conditions{' '}
          </CustomText>
          of responsible gaming
        </CustomText>
      </CustomView>
      <>
        <CustomPicker
          items={items || []}
          done={'Done'}
          prompt={'Select'}
          isVisible={show}
          selectedValue={selectedOption.value}
          onValueChange={(value, itemIndex) => {
            onValueChange(value, itemIndex)
            Device.isAndroid && setShow(false)
          }}
          onBackdropPress={() => setShow(false)}
          showPickerText={true}
          onPress={() => setShow(false)}
          text={selectedOption.label || DEFAULT_OPTION.label}
          pickerStyles={styles.PickerStyles}
        />
      </>
    </CustomView>
  )
}
