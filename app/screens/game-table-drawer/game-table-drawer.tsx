import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, Image, ScrollView, Platform } from 'react-native'
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from "@react-navigation/native"

import { CarouselScreen } from '..'
import { GameTableDrawerProps } from './game-table-drawer.props'
import styles from './game-table-drawer.styles'

import LobbyIcon from './assets/lobby-icon.svg'
import StepAwayIcon from './assets/step-away.svg'
import TableSettingsIcon from './assets/table-settings.svg'
import TableThemesIcon from './assets/table-themes.svg'
import ExitIcon from './assets/exit-icon.svg'
import ReBuyIcon from './assets/re-buy-icon.svg'
import ArrowIcon from './assets/arrow.svg'
import DropDownArrow from './assets/dropdown-arrow.svg'
import { palette } from '../../theme/palette'
import images from "../lobby-drawer/assets"

const items = [
  {
    name: 'Auto Re-buy',
    isActive: false,
  },
  {
    name: 'Auto 2x Re-buy',
    isActive: false,
  },
  {
    name: 'Auto Add-on',
    isActive: false,
  },
]

function CustomDrawerContent(props) {
  const navigation = useNavigation()

  const [isShowDropDown, triggerDropDown] = useState(false)
  const [itemsList, setActiveItems] = useState(items)

  const onPressLogout = () => {
    console.warn('on press logout')
  }

  const updateActiveItems = (index) => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const getUserAvatarSource = themeEngineObject => {
    let source = images.avatar1
    if (themeEngineObject) {
      const imageNumber = themeEngineObject.avatarImage
      const indexAvatar = imageNumber % 9
      source = images[`avatar${indexAvatar || 1}`]
    }
    return source
  }

  // @ts-ignore
  // @ts-ignore
  return (
    <SafeAreaView
      edges={Platform.OS === 'ios' ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
      style={styles.Wrapper}
    >
      <DrawerContentScrollView contentContainerStyle={styles.ContentContainer} {...props}>
        <View style={styles.ParentContainer}>
          <Image
            style={styles.UserAvatar}
            source={getUserAvatarSource(1)}
          />
          <View style={styles.UserNameContainer}>
            <Text style={styles.UserLevel}>{'username'}</Text>
            <View style={styles.UserLevelImageTextContainer}>
              <Image style={styles.UserLevelImage} source={images.userLevel}/>
              <Text style={styles.UserLevel}>{'userLevelDrawer'}</Text>
            </View>
          </View>
          <View style={styles.ProfileArrow}>
            <ArrowIcon/>
          </View>
        </View>
        <View style={styles.Separator} />
        <ScrollView>
          <View>
            <TouchableOpacity style={styles.FirstDrawerIconTextContainer} onPress={() => {}}>
              <LobbyIcon/>
              <Text style={styles.DrawerListText}>Lobby</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => triggerDropDown(!isShowDropDown)}
              style={styles.DrawerRowContainer}
            >
              <View style={styles.RightRowContainer}>
                <StepAwayIcon/>
                <Text style={styles.DrawerListText}>Sit Out</Text>
              </View>
              <View style={styles.LeftRowContainer}>
                <DropDownArrow style={isShowDropDown ? styles.DropDownOpenIcon : styles.DropDownCloseIcon}/>
              </View>
            </TouchableOpacity>
            {
              isShowDropDown &&
              <View style={styles.DropDownContainer}>
                {
                  [1, 2, 3].map((value, index) => {
                    return (
                      <TouchableOpacity key={`item-${index}`} style={styles.DrawerIconTextContainer}>
                        <Text style={styles.DrawerListText}>- Item {index + 1}</Text>
                      </TouchableOpacity>
                    )
                  })
                }
              </View>
            }
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <TableSettingsIcon/>
              <Text style={styles.DrawerListText}>Table Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <TableThemesIcon/>
              <Text style={styles.DrawerListText}>Table Themes</Text>
            </TouchableOpacity>
            <View style={styles.Separator} />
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
                      <Text style={styles.DrawerListText}>{item.name}</Text>
                    </View>
                    <View style={styles.LeftRowContainer}>
                      <Image
                        style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                        source={require('./assets/checkbox-icon.png')}
                      />
                    </View>
                  </TouchableOpacity>
                )
              })
            }
            <View style={styles.Separator} />
            <TouchableOpacity
              onPress={onPressLogout}
              style={styles.LastDrawerIconTextContainer}
            >
              <ExitIcon/>
              <Text style={styles.DrawerListText}>Exit</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </DrawerContentScrollView>
    </SafeAreaView>
  )
}

const Drawer = createDrawerNavigator()

export const GameTableDrawer: React.FunctionComponent<GameTableDrawerProps> = (props) => {
  const [isInitRender, setInitRender] = useState(true)

  useEffect(() => {
    setInitRender(false)
  }, [])

  return (
    <Drawer.Navigator
      drawerStyle={{ opacity: isInitRender ? 0 : 1 }}
      drawerContentOptions={{
        activeTintColor: palette.pink_E9,
        labelStyle: styles.LabelStyle,
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="game-table-drawer" component={CarouselScreen}/>
    </Drawer.Navigator>
  )
}
