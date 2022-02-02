import React, { FunctionComponent } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ScreenHeader, Switch } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './app-settings-game.styles'
import { Device } from '@utils'
import { useStores } from '@models'

interface AppSettingsGameProps {}

const enableAppAppearance = !Device.isRelease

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
            <Text style={styles.SettingsTitleText}>{item.title}</Text>
          </View>
          <Switch
            value={item.isSelected}
            onValueChange={(value) => onToggleSwitchHandler(value, item)}
          />
        </View>
        <View style={[styles.SettingsBottomBorder, (index + 1) === settingOptions.length && styles.SettingsBottomBorderDisabled]}></View>
      </CustomTouchableOpacity>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Game Settings'} containerStyle={styles.HeaderContainer} />
      <ScrollView
        contentContainerStyle={styles.FlatListContainer}
      >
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
