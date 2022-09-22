import React, { FunctionComponent } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, ScreenHeader, Switch } from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './app-settings-game.styles'

interface AppSettingsGameProps {}

export const AppSettingsGame: FunctionComponent<AppSettingsGameProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const settingOptions = store.PokerTables.pokerTableSettings.currentSettings.settingOptions

  const onToggleSwitchHandler = async (value, item) => {
    const index = settingOptions.findIndex(settingsItem => item.title === settingsItem.title)
    settingOptions[index].isSelected = value
    await store.PokerTables.saveTableSwitchSettings(settingOptions)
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
            <CustomText style={styles.SettingsTitleText}>{item.title}</CustomText>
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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Game Settings'} containerStyle={styles.HeaderContainer} isModal={true}/>
      <ScrollView contentContainerStyle={styles.FlatListContainer}>
        <View style={styles.SectionContainer}>
          {settingOptions.map((item, index) => (
            renderItem({ item, index })
          ))}
        </View>
        <View style={styles.PaddingBottom} />
      </ScrollView>
    </View>
  )
})
