import * as React from 'react'
import { View, Text } from 'react-native'
import { CustomGradient, CustomImage, CustomText, GradientText } from '@components'
import { styles } from './my-leaderboard.styles'
import { useNavigation } from '@react-navigation/core'

import Money from '../assets/money_1.svg'
import { images } from '@utils'
import { MyLeaderboardListItem } from '../components/my-leaderboard-list-item'

export interface LeaderboardsProps {
  navigation: any
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: string
    }
  }
}

export const MyLeaderboardTab: React.FunctionComponent<LeaderboardsProps> = ({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.goBack()
    } else {
      navigation.goBack()
    }
  }

  const onTabPress = (type) => {
    navigation.navigate('StakesSelection', { ...route.params, gameType: type })
  }

  return (
    <View style={styles.Container}>
      <CustomGradient
        colors={['#2E3546', '#2E354600']}
        style={{
          margin: 10,
          marginVertical: 15,
          marginLeft: 0,
          height: 100,
          borderWidth: 1,
          borderTopRightRadius: 30,
          borderBottomRightRadius: 30,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Money />

        <View style={styles.InfoBlock}>
          <CustomText style={styles.Heading} numberOfLines={2}>
            {'CASH SMASH'}
          </CustomText>
          <CustomText style={styles.SubText} numberOfLines={2}>
            {'Play & Earn Now!'}
          </CustomText>
        </View>

        <View style={styles.prizeBlock}>
          <GradientText style={styles.ValueText}>{'\u20B9'} 3.5 Cr</GradientText>
          <View style={styles.CashItemContainer}>
            <CustomImage source={images['image_small_cup_icon']} style={styles.SmallCup} resizeMode={'contain'} />
            <CustomText style={styles.SubText}>{'PRIZE'}</CustomText>
          </View>
        </View>
      </CustomGradient>

      <MyLeaderboardListItem />

      {/* <View style={{
     width: 0,
     height: 0,
     backgroundColor: 'transparent',
     borderStyle: 'solid',
     borderTopWidth: 0,
     borderRightWidth: 40,
     borderBottomWidth: 30,
     borderLeftWidth: 40,
     borderTopColor: 'transparent',
     borderRightColor: 'transparent',
    borderBottomColor: 'red',
     borderLeftColor: 'transparent',
     transform:[{rotateZ: '1.57rad'}],
     marginLeft: 20,
     borderWidth:2,
     
   }}></View> */}

    </View>
  )
}
