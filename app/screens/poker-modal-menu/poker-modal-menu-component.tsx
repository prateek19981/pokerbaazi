import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Image, InteractionManager, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Device } from '@utils'

import { styles } from './poker-modal-menu.styles'
import { IconAvatar } from '../../components'
import { CheckBox, Divider } from 'react-native-elements'
import { colors, Icon } from '@theme'

const userLevel = require('./assets/user-level.png')
const checkboxIcon = require('./assets/checkbox.png')

const InitialStepAwayItems = {
  sitOutNextHand: { title: 'Sitout Next Hand', type: 1 },
  sitOutNextBB: { title: 'Sitout Next BB', type: 5 },
  sitOutCash: { title: 'Sitout Cash Tables', type: 2 },
  sitOutTourney: { title: 'Sitout Tourney Tables', type: 3 },
  sitOutAll: { title: 'Sitout All Tables', type: 4 },
}

interface PokerModalMenuComponentProps {}

export const PokerModalMenuComponent: React.FunctionComponent<PokerModalMenuComponentProps> = observer(props => {
  const navigation = useNavigation()

  const store = useStores()
  const authDetails = store.AuthDetails
  const table = store.PokerTables.activeTable
  const { userSeated, sitOutOptions = {}, isTourney } = table || {}
  const isMenuOpen = store.PokerTables.showPokerMenu.isVisible

  const [isShowDropDown, triggerDropDown] = useState(false)
  const [itemsList, setActiveItems] = useState([])
  const [stepAwayItems, setStepAwayItems] = useState(InitialStepAwayItems)

  const isOFC = false

  const initialRender = useRef(true)

  useEffect(() => {
    !isMenuOpen && isShowDropDown && triggerDropDown(false)
  }, [isMenuOpen])

  const updateActiveItems = index => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const onPressNavigateToScreen = (screen = null, params = {}) => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      if (screen && screen === 'goBack') {
        navigation.goBack()
      } else {
        screen && navigation.navigate(screen, params)
      }
    })
  }

  const onGoBackToLobby = useCallback(() => {
    // console.log(Date.now(), 'Navigating to BackToLobby')
    store.PokerTables.setShowPokerMenu(false)
    InteractionManager.runAfterInteractions(() => {
      // console.log(Date.now(), 'Navigating to BackToLobby - calling navigate')
      navigation.navigate('SwitchTabs', { screen: 'HomeNavigator', params: { screen: 'LobbyNavigator' } })
    })
  }, [])

  const exitTableHandler = async () => {
    store.PokerTables.setShowPokerMenu(false)

    // This requestAnimationFrame is required to
    // prevent button from getting stuck.
    requestAnimationFrame(() => {
      const activeTable = store.PokerTables.activeTable

      // Precalculate nextActiveTable, which is a
      // table that will automatically activate after
      // exiting currently active table.
      const nextActiveTable = store.PokerTables.getNextActiveTable(activeTable)

      // Navigate!
      nextActiveTable
        ? navigation.navigate(nextActiveTable.id)
        : navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })

      // This requestAnimationFrame is required to
      // let InteractionManager catch up with animations
      // that's just started.
      requestAnimationFrame(() => {
        InteractionManager.runAfterInteractions(async () => {
          await store.PokerTables.exitTable(activeTable)
        })
      })
    })

    // requestAnimationFrame(async () => {
    //   await store.PokerTables.exitTable()
    //   requestAnimationFrame(() => {
    //     store.PokerTables.hasOpenTables
    //       ? navigation.navigate(store.PokerTables.activeTable.id)
    //       : navigation.navigate('HomeNavigator')
    //   })
    // })
  }

  const onThemeSettingsPress = () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      store.PokerTables.setShowThemeSettings(true)
    })
  }

  const leaveSeatHandler = async () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(async () => {
      await table.c.leaveSeat(table.userSeatId)
    })
  }

  const onTableSettingsPress = () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      store.PokerTables.setShowTableSettings(true)
    })
  }

  const onTopUpPress = () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      store.PokerTables.setShowTopup(true)
    })
  }

  const reBuy = async () => {
    store.PokerTables.setShowPokerMenu(false)
    await table.c.reBuyAvailability(table.userSeatId)
  }

  const updateStepAwayData = async (type: number, sitOut: boolean) => {
    await table.c.userSitOut(sitOut, type) // with error "table.userSitOut" undefined
  }

  useEffect(() => {
    if (userSeated) {
      const itemsForCheckboxList = []
      if (isTourney) {
        itemsForCheckboxList.push(
          { name: 'Auto Re-buy', isActive: false },
          { name: 'Auto 2x Re-buy', isActive: false },
          { name: 'Auto Add-on', isActive: false },
        )
      } else if (isOFC) {
        itemsForCheckboxList.push({ name: 'Exit Next Hard', isActive: false }, { name: 'Auto Ready', isActive: false })
      } 
      setActiveItems(itemsForCheckboxList)
    }
  }, [isOFC, userSeated, isTourney, table])

  const toggleRit = () => table.toggleRit()

  const toggleStraddle = () => table.toggleStraddle()

  if (initialRender.current) {
    initialRender.current = false
    return null
  }

  return (
    <SafeAreaView
      style={styles.Container}
      edges={Device.isIOS ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
    >
      <TouchableOpacity style={styles.UserInfoContainer} onPress={() => {}}>
        <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} />
        <View style={styles.UserDetails}>
          <Text style={styles.UserNickname}>{authDetails.userNickname}</Text>
          <View style={styles.UserLevel}>
            <Image style={styles.UserLevelIcon} source={userLevel} />
            <Text style={styles.UserLevelText}>{authDetails.userLevel}</Text>
          </View>
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} color={colors.palette.white} size={16} />
        </View>
      </TouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>
        <TouchableOpacity onPress={onGoBackToLobby} style={styles.Button}>
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Back to Lobby</Text>
        </TouchableOpacity>
        {userSeated ? (
          <TouchableOpacity onPress={leaveSeatHandler} style={styles.Button}>
            <Icon name={'table-leave-seat'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Leave Seat</Text>
          </TouchableOpacity>
        ) : null}

        {userSeated && !isTourney ? (
          <TouchableOpacity onPress={onTopUpPress} style={styles.Button}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Top up</Text>
          </TouchableOpacity>
        ) : null}

        {isTourney ? (
          <TouchableOpacity onPress={reBuy} style={styles.Button}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Rebuy</Text>
          </TouchableOpacity>
        ) : null}

        {userSeated ? (
          <>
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
                  const isSelected: boolean = sitOutOptions[key]
                  const item = stepAwayItems[key]
                  return (
                    <TouchableOpacity
                      key={`item-${key}`}
                      activeOpacity={0.8}
                      style={styles.StepAwayItems}
                      onPress={() => updateStepAwayData(item.type, !isSelected)}
                    >
                      <Text style={styles.MenuItemText}>- {item.title}</Text>
                      <CheckBox
                        checkedIcon={<Icon name={'tick'} size={20} color={colors.palette.blue2F} />}
                        uncheckedIcon={<Icon name={'tick'} size={20} color={colors.palette.grey57} />}
                        checked={isSelected}
                        onPress={() => updateStepAwayData(item.type, !isSelected)}
                        containerStyle={styles.CheckBoxContainerStyle}
                        title={null}
                      />
                    </TouchableOpacity>
                  )
                })}
              </View>
            )}
          </>
        ) : null}

        <TouchableOpacity onPress={onTableSettingsPress} style={styles.Button}>
          <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Table Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onThemeSettingsPress} style={styles.Button}>
          <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Table Themes</Text>
        </TouchableOpacity>

        <Divider style={styles.Divider} />

        {userSeated &&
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

        {userSeated && table.gameStraddleAllowed && (
          <TouchableOpacity onPress={toggleStraddle} style={styles.DrawerRowContainer}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>Straddle</Text>
            </View>
            <View style={styles.LeftRowContainer}>
              <Image
                style={table.gameOptionStraddleChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                source={checkboxIcon}
              />
            </View>
          </TouchableOpacity>
        )}
        {userSeated && table.gameRitAllowed && (
           <TouchableOpacity onPress={toggleRit} style={styles.DrawerRowContainer}>
           <View style={styles.RightRowContainer}>
             <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
             <Text style={styles.MenuItemText}>Run it Twice</Text>
           </View>
           <View style={styles.LeftRowContainer}>
             <Image
               style={table.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
               source={checkboxIcon}
             />
           </View>
         </TouchableOpacity>
        )}
        <Divider style={styles.Divider} />

        <TouchableOpacity onPress={exitTableHandler} style={styles.Button}>
          <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Exit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
})
