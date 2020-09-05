import * as React from 'react'
import { useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './real-cash.styles'
import { CardView } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'

const ANIMATION_DURATION = 250

export interface RealCashScreenProps {
}

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = (props) => {
  const { filters = [] } = props
  const check = useState(false)
  const value = useState(new Animated.Value(0))
  const state = useState(false)

  const buttons = filters.map(() => ({ check, value, state }))

  const _filterButton = useRef([])
  return useObserver(() => (
    <View style={styles.Row}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [styles.TableButtonTitle.color, styles.ButtonTitleChecked.color],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [
            styles.ButtonBorder.borderColor,
            buttons[index].check[1] && styles.ButtonBorderChecked.borderColor,
          ],
        })

        const iconWidth = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [0, 12 + 4],
        })

        const iconOpacity = buttons[index].value[0]

        const iconScale = buttons[index].value[0]

        const iconContainerStyle = {
          width: iconWidth,
          opacity: iconOpacity,
          transform: [{ scale: iconScale }],
        }

        const handleFilterButtonPress = () => {
          Animated.timing(buttons[index].value[0], {
            duration: ANIMATION_DURATION,
            useNativeDriver: false,
            toValue: buttons[index].check[0] ? 0 : 1,
          }).start()
          buttons[index].check[1]((v) => !v)
        }

        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            ref={_filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <Icon name={'tick-icon'} size={14} style={styles.TableRoundButton} color={colors.palette.blue04}/>
                </Animated.View>
                <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>
                  {title}
                </Animated.Text>

              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </View>
  ))
}

export const RealCash: React.FunctionComponent<RealCashScreenProps> = observer((props) => {
  return (
    <View>
      <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']}/>
      <View style={styles.CardsContainer}>
        <CardView style={styles.CardContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.leftText}>
              12113696100620111259
            </Text>
            <Text style={styles.rightText}>
              13th May, 2020 14:58:08
            </Text>
          </View>
          <View style={styles.CardContent}>
            <View>
              <Text style={styles.leftText}>
                Deposit
              </Text>
              <Text style={[styles.rightText, { color: colors.palette.green22 }]}>Success</Text>
            </View>
            <View style={styles.CashBalanceValue}>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
          </View>
        </CardView>

        <CardView style={styles.CardContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.leftText}>
              12113696100620111259
            </Text>
            <Text style={styles.rightText}>
              13th May, 2020 14:58:08
            </Text>
          </View>
          <View style={styles.CardContent}>
            <View>
              <Text style={styles.leftText}>
                Deposit
              </Text>
              <Text style={[styles.rightText, { color: colors.palette.yellow00 }]}>Pending</Text>
            </View>
            <View style={styles.CashBalanceValue}>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
          </View>
        </CardView>

        <CardView style={styles.CardContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.leftText}>
              12113696100620111259
            </Text>
            <Text style={styles.rightText}>
              13th May, 2020 14:58:08
            </Text>
          </View>
          <View style={styles.CardContent}>
            <View>
              <Text style={styles.leftText}>
                Deposit
              </Text>
              <Text style={[styles.rightText, { color: colors.palette.brown73 }]}>Failed</Text>
            </View>
            <View style={styles.CashBalanceValue}>
              <Text style={styles.BalanceText}>{'\u20B9'}25,568</Text>
            </View>
          </View>
        </CardView>
      </View>
    </View>
  )
})
