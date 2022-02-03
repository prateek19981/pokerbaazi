import React from 'react'
import { View, Text, ImageBackground, Image, TouchableOpacity, Animated } from 'react-native'
import {  colors } from '@theme'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { styles} from './styles'


const RecentWinnings = (props) => {
  const navigation = useNavigation()
  const store = useStores()

  const handleButtonClick = () => navigation.navigate('Leaderboards')


  const NoWinningView = () => (
    <View style={styles.noWinningContainerView}>
      <ImageBackground
        source={ require('../../assets/recent-winning-bg.png')}
        style={styles.imageBgStyle}
        imageStyle={styles.imageBgImageStyle}
      >
        <View style={styles.imageBgContentContainer}>
          <Image source={require('../../assets/no-winning.png')} style={styles.noWinningHeaderIcon} />
          <View style={styles.noWinningTitleContainer}>
            <Text style={styles.noWinningSubTitleText}>
              No winnings yet,
            </Text>
            <Text style={styles.noWinningSubTitleText}>
              Keep playing, keep winning!
            </Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  )

  const WinningView = () => (
    <View style={{
      width: '100%'
    }}>
      <ImageBackground
        source={ require('../../assets/recent-winning-bg-big.png')}
        style={styles.imageBigBgStyle}
        imageStyle={styles.winningBGImageStyle}
      >
        <View style={styles.imageBgContentContainer}>
          <Image resizeMode={'contain'} source={require('../../assets/winnings.png')} style={styles.winningHeaderIcon} />
          <View style={styles.winningTitleContainer}>
            <View style={styles.winningDateContainer}>
              <Text style={styles.winningHeaderText}>
                Winnings for <Text style={styles.winningHeaderDateContainer}>17-01-2022 (9 AM to 12 PM)</Text>
              </Text>
            </View>
            <View style={{
              flexDirection: 'row',
              marginTop: 7
            }}>
              <View>
                <Text style={styles.myWinningsText}>
                  My winnings
                </Text>
                <View style={styles.myWinningDetailContainer}>
                  <Image source={require('../../assets/money.png')} style={styles.moneyImage} />
                  <Text style={styles.myWinnings}>
                    55,000
                  </Text>
                </View>
              </View>
              <View style={{width: 36}} />
              <View>
                <Text style={styles.myWinningsText}>
                  My Rank
                </Text>
                <View style={styles.myWinningDetailContainer}>
                  <Image source={require('../../assets/rank.png')} style={styles.moneyImage} />
                  <Text style={styles.myWinnings}>
                    05
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
      <View style={styles.winningTileFooter}>
        <TouchableOpacity onPress={handleButtonClick}>
          <Text style={{
            color: colors.palette.white
          }}>
            Click to view all Leaderboard Winnings
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )

  return(
    <View style={[styles.container, styles.sectionBannerShadow]}>
      {
        !store.UserStore.dailyLbWinnings ?
          <WinningView />
          :
          <NoWinningView />
      }
    </View>
  )
}

export default RecentWinnings
