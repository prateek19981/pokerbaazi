import React from 'react'
import { View, ImageBackground } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { images } from '@utils'

import { CardView } from '../card-view'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { styles } from './update-username-tile-view.styles'

const buttonsConfig = {
  buttons: {
    leftButton: {
      title: "Keep Current",
    },
    rightButton: {
      title: "Change Username",
      navigateTo: "DrawerMyInfo",
    },
  }
}

const BannerFooter = ({ config, handleUsername }) => {
  const { buttons } = config
  const navigation = useNavigation()
  const store = useStores()
  const { userNickname = '' } = store.AuthStore

  const onLeftActionPress = () => {
    handleUsername(userNickname)
  }

  const onRightActionPress = () => {
    navigation.navigate(buttons.rightButton.navigateTo)
  }

  return (
    <View style={styles.TileFooter}>
      {
        buttons.leftButton
          ? <CustomTouchableOpacity onPress={onLeftActionPress} style={styles.WinningFooterButtonContainer}>
            <CustomText style={styles.NoWinningPlayEarnText}>{buttons.leftButton.title}</CustomText>
          </CustomTouchableOpacity> : null
      }
      {buttons.rightButton
        ? (
          <>
            <View style={styles.Divider} />
            <CustomTouchableOpacity onPress={onRightActionPress} style={styles.WinningFooterButtonContainer}>
              <CustomText style={styles.NoWinningPlayEarnText}>{buttons.rightButton.title}</CustomText>
            </CustomTouchableOpacity>
          </>
          ) : null
      }
    </View>
  )
}

export const UpdateUsernameTileView = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const { userNickname = '' } = store.AuthStore

  const onContainerPress = () => navigation.navigate('DrawerMyInfo')

  const useSystemUserName = (username = userNickname) => {
    store.UserStore.setNewUsername(username)
    store.UserStore.setUsernameUpdateConfirmationVisible(true)
  }

  const TileView = () => (
    <View style={styles.ImageBgContentContainer}>
      <CustomImage resizeMode={'contain'} source={images['image_avatar_18']} style={styles.WinningHeaderIcon} />
      <View style={styles.WinningTitleContainer}>
        <CustomText style={styles.TitleText}>Hey, change your username?</CustomText>
        <CustomText style={styles.WinningSubTitleText}>{`${userNickname} is your current username.`}</CustomText>
      </View>
    </View>
  )

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
      <ImageBackground
        source={images['edit_username_home_tile_bg']}
        style={styles.ImageBgStyle}
        imageStyle={styles.ImageBgImageStyle}
      >
        <TileView />
        <BannerFooter config={buttonsConfig} handleUsername={useSystemUserName} />
      </ImageBackground>
    </CardView>
  )
})
