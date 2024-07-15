import React, { FunctionComponent, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomImage, CustomTouchableOpacity, RangeSlider, ScreenHeader, SliderType, Switch, Tooltip } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './app-settings-game.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { BUY_IN_OPTIONS, initialBuyInPreferences } from '../../../models/poker-tables'
import { getImage } from '@assets'

interface AppSettingsGameProps {}

export const AppSettingsGame: FunctionComponent<AppSettingsGameProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const settingOptions = store.PokerTables.pokerTableSettings.currentSettings.settingOptions
  const buyInPreferences = useRef(store.PokerTables.pokerTableSettings.currentSettings.buyInPreferences || initialBuyInPreferences).current
  const initialDefaultBuyInValue = useRef(buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct).current
  const { defaultBuyinEnabled, autoTopUpEnabled } = store.AppStaticConfigStore.gameSettingsConfig
  const [sliderWidth, setSliderWidth] = useState<number>(0)
  const [, refresh] = useState<boolean>(false)

  const onToggleSwitchHandler = async (value, item) => {
    const index = settingOptions.findIndex(settingsItem => item.title === settingsItem.title)
    settingOptions[index].isSelected = value
    await store.PokerTables.saveTableSwitchSettings(settingOptions, buyInPreferences)
  }

  const onToggleBuyInSwitchHandler = async (value, item, isDefaultBuyIn) => {
    const index = buyInPreferences?.options?.findIndex(buyInItem => item.title === buyInItem.title)
    buyInPreferences.options[index].isSelected = value
    await store.PokerTables.saveTableSwitchSettings(settingOptions, buyInPreferences)
    refresh(fresh => !fresh)

    trackEventCleverTap(isDefaultBuyIn ? TRACK_EVENTS.DEFAULT_BUYIN_TOGGLE : TRACK_EVENTS.AUTO_TOPUP_TOGGLE, store.AuthStore, {
      action: value ? 'enable' : 'disable',
      clicked_item_section: 'global_settings',
    })
  }

  const handleSliderValueChange = (index: number, value: number, isMinimum?: boolean) => {
    if (buyInPreferences?.options?.[index]) {
      if (index === 0) buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct = value
      else if (isMinimum) buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold = value
      else buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue = value
    }
  }

  const onBackButtonPress = async () => {
    if (defaultBuyinEnabled || autoTopUpEnabled) {
      await store.PokerTables.saveTableSwitchSettings(settingOptions, buyInPreferences)
      await trackEventCleverTap(TRACK_EVENTS.DEFAULT_BUYIN_SLIDER_POSITION, store.AuthStore, {
        start: initialDefaultBuyInValue,
        stop: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct,
        clicked_item_section: 'global_settings',
      })

      await trackEventCleverTap(TRACK_EVENTS.AUTO_TOPUP_SLIDERS_POSITION, store.AuthStore, {
        value_topup_when: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpStakeThreshold,
        value_topup_to: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpValue,
        clicked_item_section: 'global_settings',
      })
    }

    navigation && navigation.goBack()
  }

  const renderItem = ({ item, index }) => {
    return (
      <CustomTouchableOpacity
        style={styles.SettingsContentContainer}
        key={item.title}
        activeOpacity={1}
      >
        <View style={styles.SettingsItemContainer}>
          <View style={styles.SettingsIconTitleContainer}>
            <CustomFastText style={styles.SettingsTitleText}>{item.title}</CustomFastText>
          </View>
          <Switch
            value={item.isSelected}
            onValueChange={(value) => onToggleSwitchHandler(value, item)}
          />
        </View>
        <View style={[styles.SettingsBottomBorder, (index + 1) === settingOptions.length && styles.SettingsBottomBorderDisabled]}/>
      </CustomTouchableOpacity>
    )
  }

  const handleInfoTrackEvents = (isDefaultBuyIn: boolean) => {
    trackEventCleverTap(isDefaultBuyIn ? TRACK_EVENTS.DEFAULT_BUYIN_INFO : TRACK_EVENTS.AUTO_TOPUP_INFO, store.AuthStore, {
      clicked_item_section: 'global_settings',
    })
  }

  const buyInPreferencesItem = ({ item, index }) => {
    const isDefaultBuyIn = index === BUY_IN_OPTIONS.defaultBuyIn
    const infoText = isDefaultBuyIn ? `If your buy-in setting is lower than the table's minimum, you will be seated with minimum buy-in` : `If you do not wish to bring additional chips to the table, please do not use this feature`

    if (isDefaultBuyIn && !defaultBuyinEnabled) return null
    if (!isDefaultBuyIn && !autoTopUpEnabled) return null

    return (
      <CustomTouchableOpacity
        style={[styles.BuyInPreferenceContainer, item.isSelected && styles.BuyInPreferenceSelected, buyInPreferences?.options?.[index - 1]?.isSelected && index !== 0 && item.isSelected && styles.BuyInTopBorder]}
        key={item.title}
        activeOpacity={1}
        testID={isDefaultBuyIn ? 'global-settings-default-buy-in' : 'global-settings-auto-topup'}
      >
        <View style={[styles.BuyInItemContainer, (index === buyInPreferences?.options?.length - 1 || item.isSelected) && styles.BuyInLastPreferenceContainer]}>
          <View
            onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width)}
            style={styles.BuyInItem}
          >
            <View style={styles.SettingsIconTitleContainer}>
              <CustomFastText style={styles.SettingsTitleText}>{item.title}</CustomFastText>
              <Tooltip
                skipAndroidStatusBar={true}
                pointerColor={colors.inverseBlueWhiteColor}
                containerStyle={styles.InfoView}
                backgroundColor={colors.inverseBlueWhiteColor}
                overlayColor={colors.palette.transparent}
                onOpen={() => handleInfoTrackEvents(isDefaultBuyIn)}
                popover={<CustomFastText style={styles.InfoText}>{infoText}</CustomFastText>}
              >
                <CustomImage style={styles.BuyInPreferenceInfoIcon} source={getImage('image_info')} />
              </Tooltip>
            </View>
            <Switch
              value={item.isSelected}
              onValueChange={(value) => onToggleBuyInSwitchHandler(value, item, isDefaultBuyIn)}
            />
          </View>
        </View>
        {item.isSelected && <>
          <View style={styles.SliderContainer}>
            <RangeSlider
              single={isDefaultBuyIn}
              sliderWidth={sliderWidth}
              min={0}
              max={100}
              step={10}
              minIntValue={isDefaultBuyIn ? 10 : item.autoTopUpStakeThreshold || 100}
              maxIntValue={isDefaultBuyIn ? null : item.autoTopUpValue || 100}
              rangeValue={isDefaultBuyIn ? item.defaultBuyInPct || 100 : null}
              sliderId={isDefaultBuyIn ? 'default-buy-in' : 'auto-top-up'}
              unit={'%'}
              sliderType={SliderType.REANIMATED}
              editable={false}
              showMinValue={true}
              showMaxValue={true}
              onValueChange={(value, isMinimum) => handleSliderValueChange(index, value, isMinimum)}
              maxThumb={'image_thumb_slider_gameplay'}
            />
          </View>
          {/* <View style={styles.CheckboxContainer}>
            {!!item.checkMessage && <>
              <View style={styles.CheckboxBorder} />
              <CheckBox
                checked={item.isChecked}
                title={item.checkMessage}
                containerStyle={styles.CheckContainerStyle}
                textStyle={styles.CheckTextStyle}
                checkedIcon={<Icon name={'checkbox-checked'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.black212} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.black212} />}
                onPress={() => {}}
              />
            </>}
          </View> */}
        </>}
      </CustomTouchableOpacity>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Game Settings'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} isModal={true}/>
      <ScrollView contentContainerStyle={styles.FlatListContainer}>
        <View style={styles.SectionContainer}>
          {!!buyInPreferences?.title && (defaultBuyinEnabled || autoTopUpEnabled) && <View style={styles.BuyInPreferencesContainer} testID='global-settings-buy-in-preferences'>
            <CustomFastText style={styles.BuyInPreferencesTitle}>{buyInPreferences.title}</CustomFastText>
            <View style={styles.BuyInOptionsContainer}>
              {buyInPreferences?.options?.map((item: any, index: number) => (
                buyInPreferencesItem({ item, index })
              ))}
            </View>
          </View>}
          {settingOptions.map((item, index) => (
            renderItem({ item, index })
          ))}
        </View>
        <View style={styles.PaddingBottom} />
      </ScrollView>
    </View>
  )
})
