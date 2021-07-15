import React from 'react'
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './store-reward-address-screen.styles'
import { Button, CardView, CustomImage, ScreenHeader, CustomSafeAreaView } from '@components'
import { colors, Icon } from '@theme'
import { Device, images, ScrollView } from '@utils'

import { useNavigation } from '@react-navigation/core'

export interface StoreRewardAddressScreenProps {
  route: {
    params: any
  }
}

export const StoreRewardAddressScreen: React.FunctionComponent<StoreRewardAddressScreenProps> = observer((props) => {

  const { modalData } = props.route?.params

  const navigation = useNavigation()

  const closeModal = () => {
    return null
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader
        title={'Address'}
      />
      <ScrollView>
        <CardView style={styles.AddressContainer}>
          <View style={styles.FullNameTagContainer}>
            <View style={styles.FullNameContainer}>
              <Text style={styles.FullNameText}>Full Name </Text>
              <Text style={styles.DefaultText}>( Default )</Text>
            </View>
            <View style={styles.AddressTagContainer}>
              <Text style={styles.AddressTag}>HOME</Text>
            </View>
          </View>
          <Text style={styles.Address}>H - R/34 Paradise Garden, Flat no - 2A, Block - B, Delhi, 110088</Text>
          <View style={styles.MobileContainer}>
            <Text style={styles.MobileText}>Mobile: </Text>
            <Text style={styles.MobileNo}>9999456778</Text>
          </View>
          <Button
            title={'CHANGE OR ADD NEW ADDRESS'}
            type="solid"
            containerStyle={styles.ChangeAddressButtonContainer}
            buttonStyle={styles.ChangeAddressButton}
            titleStyle={styles.ChangeAddressButtonText}
            onPress={() => navigation.navigate('StoreRewardSelectAddressScreen')}
          />
        </CardView>
        <View style={styles.EstimatedDeliveryTextContainer}>
          <Text style={styles.EstimatedDeliveryText}>ESTIMATED DELIVERY :  </Text>
          <Text style={styles.EstimatedDeliverySubText}>The item will be delivered in 7 - 10 days.</Text>
        </View>
        <CardView style={styles.ProductContainer}>
          <ImageBackground resizeMode={'stretch'}
            source={{ uri: modalData.backgroundImage3x }}
            style={styles.BackgroundImage}>
            <View style={styles.CrossIconContainer}>
              <TouchableOpacity activeOpacity={0.6} onPress={closeModal}>
                <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
              </TouchableOpacity>
            </View>
            <View style={styles.RewardsDetailsContainer}>
              <View style={styles.ProductImageContainer}>
                <CustomImage resizeMode={'contain'} source={{ uri: modalData.image3x }} style={styles.ProductImage} />
              </View>
              <Text style={[styles.ProductText1, { color: modalData.titleTextColor }]}>{modalData.title}</Text>
              <Text style={[styles.ProductText2, { color: modalData.subTitleTextColor }]}>{modalData.subTitle}</Text>
            </View>
            <View style={styles.RewardsPointsContainer}>
              <View style={[styles.RewardsPointsButton, { backgroundColor: modalData.diamondBtnBgColor }]}>
                <CustomImage source={images['image_diamond_reward_icon']} style={styles.RewardDiamondIcon} />
                <Text style={[styles.ProductPointsText, { color: modalData.diamondBtnTextColor }]}>{modalData.diamondsRequired}</Text>
              </View>
            </View>
          </ImageBackground>
        </CardView>
      </ScrollView>
      <Button
        title={'CONTINUE'}
        type="solid"
        containerStyle={styles.ContinueButtonContainer}
        buttonStyle={styles.ContinueButton}
        titleStyle={styles.ContinueButtonText}
        onPress={() => navigation.navigate('Store')}
      />
    </CustomSafeAreaView>
  )
})
