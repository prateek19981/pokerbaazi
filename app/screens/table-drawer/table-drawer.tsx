// TODO: Refactor this drawer according to lobby-drawer

import React, { useState } from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { DrawerContentScrollView } from '@react-navigation/drawer'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'
import { Device } from '../../utils'

import { TableDrawerProps } from './table-drawer.props'
import { styles } from './table-drawer.styles'
import Presets from './table-drawer.presets'

import ExitIcon from './assets/exit-icon.svg'
import ReBuyIcon from './assets/re-buy-icon.svg'
import ArrowIcon from './assets/arrow.svg'
import DropDownArrow from './assets/dropdown-arrow.svg'

import { IconAvatar } from '../../components'

const userLevel = require('./assets/user-level.png')
const checkboxIcon = require('./assets/checkbox-icon.png')

export const TableDrawer: React.FunctionComponent<TableDrawerProps> = observer((props) => {
  const rootStore = useStores()

  const [isShowDropDown, triggerDropDown] = useState(false)
  const [itemsList, setActiveItems] = useState(Presets.type7.item6.items)

  const updateActiveItems = (index) => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const contentData = Presets.type7

  return (
    <SafeAreaView
      style={styles.Wrapper}
      edges={Device.isIOS ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
    >
      <DrawerContentScrollView contentContainerStyle={styles.ContentContainer} {...props}>
        <View style={styles.UserInfoContainer}>
          <IconAvatar icon={rootStore.UserInfoStore.avatarImage}/>
          <View style={styles.UserNickname}>
            <Text style={styles.UserLevelText}>{'username'}</Text>
            <View style={styles.UserLevelText}>
              <Image style={styles.UserLevelIcon} source={userLevel}/>
              <Text style={styles.UserLevelText}>{'userLevelDrawer'}</Text>
            </View>
          </View>
          <View style={styles.ProfileArrow}>
            <ArrowIcon/>
          </View>
        </View>
        <View style={styles.Separator}/>
        <ScrollView>
          <View>
            {
              contentData.item1 &&
              <TouchableOpacity style={styles.FirstDrawerIconTextContainer}>
                <contentData.item1.icon/>
                <Text style={styles.MenuItemText}>{contentData.item1.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item2 &&
              <TouchableOpacity style={styles.FirstDrawerIconTextContainer}>
                <contentData.item2.icon/>
                <Text style={styles.MenuItemText}>{contentData.item2.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item2a &&
              <TouchableOpacity style={styles.FirstDrawerIconTextContainer}>
                <contentData.item2a.icon/>
                <Text style={styles.MenuItemText}>{contentData.item2a.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item3 &&
              <TouchableOpacity
                onPress={() => triggerDropDown(!isShowDropDown)}
                style={styles.DrawerRowContainer}
              >
                <View style={styles.RightRowContainer}>
                  <contentData.item3.icon/>
                  <Text style={styles.MenuItemText}>{contentData.item3.name}</Text>
                </View>
                <View style={styles.LeftRowContainer}>
                  <DropDownArrow style={isShowDropDown ? styles.DropDownOpenIcon : styles.DropDownCloseIcon}/>
                </View>
              </TouchableOpacity>
            }
            {
              isShowDropDown &&
              <View style={styles.DropDownContainer}>
                {
                  [1, 2, 3].map((value, index) => {
                    return (
                      <TouchableOpacity key={`item-${index}`} style={styles.Button}>
                        <Text style={styles.MenuItemText}>- Item {index + 1}</Text>
                      </TouchableOpacity>
                    )
                  })
                }
              </View>
            }
            {
              contentData.item3 &&
              <TouchableOpacity style={styles.Button}>
                <contentData.item4.icon/>
                <Text style={styles.MenuItemText}>{contentData.item4.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item3 &&
              <TouchableOpacity style={styles.Button}>
                <contentData.item5.icon/>
                <Text style={styles.MenuItemText}>{contentData.item4.name}</Text>
              </TouchableOpacity>
            }
            <View style={styles.Separator}/>
            {
              itemsList.map((item, index) => {
                return (
                  <TouchableOpacity
                    onPress={() => updateActiveItems(index)}
                    key={`item-${index}`}
                    style={styles.DrawerRowContainer}
                  >
                    <View style={styles.RightRowContainer}>
                      <ReBuyIcon/>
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
              })
            }
            <View style={styles.Separator}/>
            <TouchableOpacity style={styles.LastDrawerIconTextContainer} onPress={() => rootStore.logout()}>
              <ExitIcon/>
              <Text style={styles.MenuItemText}>Exit</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </DrawerContentScrollView>
    </SafeAreaView>
  )
})
