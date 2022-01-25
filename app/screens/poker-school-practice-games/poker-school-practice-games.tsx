import React, { FunctionComponent, useEffect, useRef } from 'react'
import { HomePracticeGamesTopNavigator } from '../../navigation/home-practice-games-navigator'
import { colors } from '@theme'
import { styles } from './poker-school-practice-games.styles'
import { HeaderAddCashButton, ScreenHeader } from '@components'
import { View } from 'react-native'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'

export interface PokerSchoolPracticeGamesProps {
  route: {
    params: {
      tab?: string,
      from?: string
    }
  }
}

export const PokerSchoolPracticeGames: FunctionComponent<PokerSchoolPracticeGamesProps> = props => {
  const store = useStores()
  const { avatarImage } = store.AuthStore
  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused) {
      store.CashierStore.getCashierData('balance-home', false, false)
    }
  }, [isFocused])

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton
        showBalance={true}
        addChipsButtonStyle={styles.HeaderAddCashButton}
        amountTextStyle={styles.AmountText}
      />
    </View>
  )

  return (
    <View style={styles.Container}>
    <ScreenHeader
      avatarImage={avatarImage}
      title={'Practice Poker'}
      titleColor={colors.palette.black}
      barStyle={'dark-content'}
      containerStyle={styles.HeaderContainer}
      rightComponent={getRightComponent()}
      centerContainerStyle={styles.HeaderCenterContainer}
    />
      <HomePracticeGamesTopNavigator {...props}/>
    </View>
  )
}
