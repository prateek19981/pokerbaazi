import React, { useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, Switch } from '@components'
import { ScrollView } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../../models/poker-tables/poker-table-view'
import { SETTINGS_OPTIONS } from '../../../../../../models/poker-tables'
import { styles } from './poker-modal-settings-basic-options.styles'

interface PokerModalSettingsBasicOptionsProps {
  activeTable: PokerTableView
  settingOptions: any
}

interface BasicSettingItemProps {
  index: number
  item: any
  settingOptions: any
}

const BasicSettingItem = observer((props: BasicSettingItemProps) => {
  const store = useStores()

  const { item, index, settingOptions } = props

  const switchRefs = useRef([]).current

  const isSelected = index === SETTINGS_OPTIONS.showStackInBB ? store.PokerTables.activeTable?.isStackBB : item.isSelected

  const toggleValue = () => {
    if (index === SETTINGS_OPTIONS.showStackInBB) {
      store.PokerTables.formatBalance()
      switchRefs[index].setValue(!isSelected)
    } else {
      settingOptions[index].isSelected = !settingOptions[index].isSelected
      switchRefs[index].setValue(settingOptions[index].isSelected)
    }
  }

  return (
    <>
      <CustomTouchableOpacity style={styles.ItemContainer} activeOpacity={1} disabled={item.isDisabled} onPress={toggleValue}>
        <CustomText style={[styles.ItemText, item.isDisabled && { color: colors.palette.white86 }]}>{item.title}</CustomText>
        <Switch disabled={true} ref={(ref) => { switchRefs[index] = ref }} style={styles.SwitchStyle} value={isSelected} />
      </CustomTouchableOpacity>
      {!!item.desc && <CustomText style={[styles.ItemDesc, item.isDisabled]}>{item.desc}</CustomText>}
    </>
  )
})

export const PokerModalSettingsBasicOptions = (props: PokerModalSettingsBasicOptionsProps) => {
  const { settingOptions, activeTable } = props
  if (activeTable.isOFC) {
    return (
      <ScrollView>
      <View style={styles.ContentContainer}>
        {settingOptions?.map((setting: { title: string }, index: number) => {
          if (setting.title === 'Sounds' || setting.title === 'Vibration') return <BasicSettingItem key={setting.title} item={setting} index={index} settingOptions={settingOptions} />
          else return <React.Fragment key={index}></React.Fragment>
        }
        )}
      </View>
      </ScrollView>
    )
  }
  return (
    <ScrollView>
      <View style={styles.ContentContainer}>
        {settingOptions?.map((setting: { title: string }, index: number) => (
          <BasicSettingItem key={setting.title} item={setting} index={index} settingOptions={settingOptions} />
        ))}
      </View>
    </ScrollView>
  )
}
