import React, { useEffect, useState } from 'react'
import { Image, ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Device } from '@utils'

import { PokerDrawerProps } from './poker-drawer.props'
import { styles } from './poker-drawer.styles'
// import Presets from './poker-drawer.presets'
import { IconAvatar } from '../../components'
import { Divider } from 'react-native-elements'
import { colors, Icon } from '@theme'

import { toJS } from 'mobx'

const userLevel = require('./assets/user-level.png')
const checkboxIcon = require('./assets/checkbox.png')

const stepAwayItems = {
  sitOutNextHand: { title: 'Sitout Next Hand', type: 1 },
  sitOutNextBB: { title: 'Sitout Next BB', type: 5 },
  sitOutCash: { title: 'Sitout Cash Tables', type: 2 },
  sitOutTourney: { title: 'Sitout Tourney Tables', type: 3 },
  sitOutAll: { title: 'Sitout All Tables', type: 4 },
}

export const PokerDrawer: React.FunctionComponent<PokerDrawerProps> = observer(props => {
  const { navigation } = props
  const store = useStores()
  const table = store.PokerTableMain.GameTables.get(store.PokerTableMain.activeGameTableInfo.tableId)
  const activeGameTableId = store.PokerTableMain.activeGameTableInfo.tableId
  const [isShowDropDown, triggerDropDown] = useState(false)
  const isTournament = false
  const isOFC = false
  const { isSeated, sitOutMap = {} } = table || {}
  const [itemsList, setActiveItems] = useState([])

  const updateActiveItems = index => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }
  const onPressNavigateToScreen = (screen = null, params = {}) => {
    requestAnimationFrame(() => {
      navigation.closeDrawer()
      screen && navigation.navigate(screen, params)
    })
  }

  const exitTableHandler = async () => {
    navigation.closeDrawer()
    try {
      const tableId = toJS(store.PokerTableMain.activeGameTableInfo.tableId)
      const tableIndex = toJS(store.PokerTableMain.activeGameTableInfo.tableIndex)
      if (tableId) {
        const table = store.PokerTableMain.GameTables.get(tableId)
        table && (await table.quit())
        store.PokerTableMain.removeGameTableConnection(Number(tableId))
        if (store.PokerTableMain.openTables.length > 1) store.PokerTableMain.removeOpenTables(tableIndex)
        else navigation.navigate('LobbyNavigator')
      }
    } catch (error) {
      console.error('Error at exitTableHandler', error)
    }
  }

  const onThemeSettingsPress = () => {
    navigation.closeDrawer()
    store.PokerModals.setShowThemeSettings(true)
  }

  const leaveSeatHandler = () => {
    navigation.closeDrawer()
    table.leaveSeat()
  }

  const onTableSettingsPress = () => {
    navigation.closeDrawer()
    store.PokerModals.setShowTableSettings(true)
    // showTableSettings && showTableSettings()
  }

  const onTopUpPress = () => {
    navigation.closeDrawer()
    store.PokerModals.setShowTopup(true)
  }

  const updateStepAwayData = (type, sitOut: boolean) => {
    table.userSitOut(sitOut, type)
  }

  useEffect(() => {
    if (isSeated) {
      const itemsForCheckboxList = []
      if (isTournament) {
        itemsForCheckboxList.push(
          { name: 'Auto Re-buy', isActive: false },
          { name: 'Auto 2x Re-buy', isActive: false },
          { name: 'Auto Add-on', isActive: false },
        )
      } else if (isOFC) {
        itemsForCheckboxList.push({ name: 'Exit Next Hard', isActive: false }, { name: 'Auto Ready', isActive: false })
      } else {
        table.straddle && itemsForCheckboxList.push({ name: 'Straddle', isActive: false })
        table.rit && itemsForCheckboxList.push({ name: 'Run it Twice', isActive: false })
      }
      setActiveItems(itemsForCheckboxList)
    }
  }, [isOFC, isSeated, isTournament, table])

  return (
    <SafeAreaView
      style={styles.Container}
      edges={Device.isIOS ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
    >
      <TouchableOpacity style={styles.UserInfoContainer} onPress={() => {}}>
        <IconAvatar style={styles.AvatarImage} icon={store.avatarImage}/>
        <View style={styles.UserDetails}>
          <Text style={styles.UserNickname}>{store.userNickname}</Text>
          <View style={styles.UserLevel}>
            <Image style={styles.UserLevelIcon} source={userLevel}/>
            <Text style={styles.UserLevelText}>{store.userLevel}</Text>
          </View>
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} color={colors.palette.white} size={16} />
        </View>
      </TouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>
        <TouchableOpacity onPress={() => onPressNavigateToScreen('LobbyNavigator')} style={styles.Button}>
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Back to Lobby</Text>
        </TouchableOpacity>
        {isSeated ? (
          <TouchableOpacity onPress={leaveSeatHandler} style={styles.Button}>
            <Icon name={'table-leave-seat'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Leave Seat</Text>
          </TouchableOpacity>
        ) : null}

        {isSeated ? (
          <TouchableOpacity onPress={onTopUpPress} style={styles.Button}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Top up</Text>
          </TouchableOpacity>
        ) : null}

        {isTournament ? (
          <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Rebuy</Text>
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity onPress={() => triggerDropDown(!isShowDropDown)} style={styles.DrawerRowContainer}>
          <View style={styles.RightRowContainer}>
            <Icon name={'table-step-away'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Step Away</Text>
          </View>
          <View style={styles.LeftRowContainer}>
            {!isShowDropDown ? (
              <Icon name={'lobby-drawer-arrow'} size={12} style={styles.SitOutArrow} />
            ) : (
              <Icon name={'table-arrow-down'} size={12} style={styles.SitOutArrow} />
            )}
          </View>
        </TouchableOpacity>
        {isShowDropDown && (
          <View style={styles.DropDownContainer}>
            {Object.keys(stepAwayItems).map((key, index) => {
              return (
                <View key={`item-${key}`} style={styles.StepAwayItems}>
                  <Text style={styles.MenuItemText}>- {stepAwayItems[key].title}</Text>
                  <Icon name={'checkbox-unchecked'} color={colors.palette.white} size={12} />
                  <Icon name={'checkbox-checked'} color={colors.palette.white} size={12} />
                  {/* <Switch */}
                  {/*  disabled={!isSeated} */}
                  {/*  value={sitOutMap[key]} */}
                  {/*  onValueChange={sitOut => updateStepAwayData(stepAwayItems[key].type, sitOut)} */}
                  {/* /> */}
                </View>
              )
            })}
          </View>
        )}

        <TouchableOpacity onPress={onTableSettingsPress} style={styles.Button}>
          <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Table Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onThemeSettingsPress} style={styles.Button}>
          <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Table Themes</Text>
        </TouchableOpacity>

        <Divider style={styles.Divider} />

        {isSeated &&
          itemsList.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => updateActiveItems(index)}
                key={`item-${index}`}
                style={styles.DrawerRowContainer}
              >
                <View style={styles.RightRowContainer}>
                  <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                  <Text style={styles.MenuItemText}>{item.name}</Text>
                </View>
                <View style={styles.LeftRowContainer}>
                  <Image
                    style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                    source={checkboxIcon}
                  />
                </View>
              </TouchableOpacity>
            )
          })}
        <Divider style={styles.Divider}/>
        <TouchableOpacity onPress={exitTableHandler} style={styles.Button}>
          <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20}/>
          <Text style={styles.MenuItemText}>Exit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
})
