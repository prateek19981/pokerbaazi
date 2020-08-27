import React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Device } from '@utils'
import { DrawerActions, useNavigation } from '@react-navigation/native'

import { TableDrawerProps } from './table-drawer.props'
import { styles } from './table-drawer.styles'
// import Presets from './table-drawer.presets'
import { IconAvatar } from '../../components'
import { Divider } from 'react-native-elements'
import { colors, Icon } from '@theme'

const userLevel = require('./assets/user-level.png')
const checkboxIcon = require('./assets/checkbox.png')

export const TableDrawer: React.FunctionComponent<TableDrawerProps> = observer((props) => {
  const rootStore = useStores()
  const navigation = useNavigation()

  const onPressNavigateToScreen = (screen = null, params = {}) => {
    navigation.dispatch(DrawerActions.closeDrawer())
    screen && navigation.navigate(screen, params)
  }

  return (
    <SafeAreaView
      style={styles.Container}
      edges={Device.isIOS ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
    >
      <TouchableOpacity style={styles.UserInfoContainer} onPress={() => {
      }}>
        <IconAvatar style={styles.AvatarImage} icon={rootStore.UserInfoStore.avatarImage}/>
        <View style={styles.UserDetails}>
          <Text style={styles.UserNickname}>{rootStore.UserInfoStore.userNickname}</Text>
          <View style={styles.UserLevel}>
            <Image style={styles.UserLevelIcon} source={userLevel}/>
            <Text style={styles.UserLevelText}>{rootStore.UserInfoStore.userLevel}</Text>
          </View>
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} color={colors.palette.white} size={16}/>
        </View>
      </TouchableOpacity>

      <Divider style={styles.Divider}/>

      <ScrollView {...props}>

        <TouchableOpacity
          onPress={() => onPressNavigateToScreen('LobbyNavigator')}
          style={styles.Button}
        >
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20}/>
          <Text style={styles.MenuItemText}>Back to Lobby</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onPressNavigateToScreen()}
          style={styles.Button}
        >
          <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20}/>
          <Text style={styles.MenuItemText}>Table Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onPressNavigateToScreen()}
          style={styles.Button}
        >
          <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20}/>
          <Text style={styles.MenuItemText}>Table Themes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onPressNavigateToScreen()}
          style={styles.Button}
        >
          <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20}/>
          <Text style={styles.MenuItemText}>Re-Buy</Text>
        </TouchableOpacity>

        <Divider style={styles.Divider}/>

        <TouchableOpacity onPress={() => rootStore.logout()} style={styles.Button}>
          <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20}/>
          <Text
            style={styles.MenuItemText}>Exit</Text></TouchableOpacity>

        {/* { */}
        {/*   contentData.item1 && */}
        {/*   <TouchableOpacity */}
        {/*     style={styles.FirstDrawerIconTextContainer} */}
        {/*     onPress={() => navigation.goBack()} */}
        {/*   > */}
        {/*     <contentData.item1.icon/> */}
        {/*     <Text style={styles.MenuItemText}>{contentData.item1.name}</Text> */}
        {/*   </TouchableOpacity> */}
        {/* } */}
        {/* { */}
        {/*   contentData.item2 && */}
        {/*   <TouchableOpacity style={styles.FirstDrawerIconTextContainer}> */}
        {/*     <contentData.item2.icon/> */}
        {/*     <Text style={styles.MenuItemText}>{contentData.item2.name}</Text> */}
        {/*   </TouchableOpacity> */}
        {/* } */}
        {/* { */}
        {/*   contentData.item2a && */}
        {/*   <TouchableOpacity style={styles.FirstDrawerIconTextContainer}> */}
        {/*     <contentData.item2a.icon/> */}
        {/*     <Text style={styles.MenuItemText}>{contentData.item2a.name}</Text> */}
        {/*   </TouchableOpacity> */}
        {/* } */}
        {/* { */}
        {/*   contentData.item3 && */}
        {/*   <TouchableOpacity */}
        {/*     onPress={() => triggerDropDown(!isShowDropDown)} */}
        {/*     style={styles.DrawerRowContainer} */}
        {/*   > */}
        {/*     <View style={styles.RightRowContainer}> */}
        {/*       <contentData.item3.icon/> */}
        {/*       <Text style={styles.MenuItemText}>{contentData.item3.name}</Text> */}
        {/*     </View> */}
        {/*     <View style={styles.LeftRowContainer}> */}
        {/*       <DropDownArrow style={isShowDropDown ? styles.DropDownOpenIcon : styles.DropDownCloseIcon}/> */}
        {/*     </View> */}
        {/*   </TouchableOpacity> */}
        {/* } */}
        {/* { */}
        {/*   isShowDropDown && */}
        {/*   <View style={styles.DropDownContainer}> */}
        {/*     { */}
        {/*       [1, 2, 3].map((value, index) => { */}
        {/*         return ( */}
        {/*           <TouchableOpacity key={`item-${index}`} style={styles.Button}> */}
        {/*             <Text style={styles.MenuItemText}>- Item {index + 1}</Text> */}
        {/*           </TouchableOpacity> */}
        {/*         ) */}
        {/*       }) */}
        {/*     } */}
        {/*   </View> */}
        {/* } */}
        {/* { */}
        {/*   contentData.item3 && */}
        {/*   <TouchableOpacity style={styles.Button}> */}
        {/*     <contentData.item4.icon/> */}
        {/*     <Text style={styles.MenuItemText}>{contentData.item4.name}</Text> */}
        {/*   </TouchableOpacity> */}
        {/* } */}
        {/* { */}
        {/*   contentData.item3 && */}
        {/*   <TouchableOpacity style={styles.Button}> */}
        {/*     <contentData.item5.icon/> */}
        {/*     <Text style={styles.MenuItemText}>{contentData.item4.name}</Text> */}
        {/*   </TouchableOpacity> */}
        {/* } */}

        {/* <Divider/> */}

        {/* { */}
        {/*   itemsList.map((item, index) => { */}
        {/*     return ( */}
        {/*       <TouchableOpacity */}
        {/*         onPress={() => updateActiveItems(index)} */}
        {/*         key={`item-${index}`} */}
        {/*         style={styles.DrawerRowContainer} */}
        {/*       > */}
        {/*         <View style={styles.RightRowContainer}> */}
        {/*           <ReBuyIcon/> */}
        {/*           <Text style={styles.MenuItemText}>{item.name}</Text> */}
        {/*         </View> */}
        {/*         <View style={styles.LeftRowContainer}> */}
        {/*           <Image */}
        {/*             style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage} */}
        {/*             source={checkboxIcon} */}
        {/*           /> */}
        {/*         </View> */}
        {/*       </TouchableOpacity> */}
        {/*     ) */}
        {/*   }) */}
        {/* } */}
        {/* <Divider/> */}
        {/* <TouchableOpacity style={styles.LastDrawerIconTextContainer} onPress={() => rootStore.logout()}> */}
        {/*   <ExitIcon/> */}
        {/*   <Text style={styles.MenuItemText}>Exit</Text> */}
        {/* </TouchableOpacity> */}

      </ScrollView>

    </SafeAreaView>
  )
})
