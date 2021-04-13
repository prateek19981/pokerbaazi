import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList, Keyboard } from 'react-native'
import { styles } from './transaction-raf.styles'
import { CardView, GenericErrorLottie, LoadProgress, OtpModal } from '@components'
import { colors, Icon } from '@theme'
import ScissorIcon from './scissor.svg'
import { useStores } from '@models'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { images, validate } from '@utils'
import moment from 'moment'
import { translate } from '../../../i18n'

const noResultsImage = images['image_no_private_tables']
const ANIMATION_DURATION = 250

const ITEM_HEIGHT = 125

export interface TransactionsProps {
}

export interface FilterButtonsProps {
  filters?: Array<string>
  filters1?: Array<string>
  toggleIcon?: boolean
  fetchReferralTransaction?: any
}

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = observer(props => {
  const { filters = [], fetchReferralTransaction } = props
  const buttons = filters.map(() => ({
    check: useState(false),
    value: useState(new Animated.Value(0)),
    state: useState(false),
  }))
  const filterButton = filters.map(() => useRef(null))
  return (
    <View style={styles.Row}>
      {filters.map((title, index) => {
        const titleColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [colors.palette.grey9E, colors.palette.blue04],
        })
        const borderColor = buttons[index].value[0].interpolate({
          inputRange: [0, 1],
          outputRange: [
            colors.palette.grey9E,
            buttons[index].check[1] && colors.palette.blue04,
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
          if (!buttons[index].check[0]) {
            if (index === 0) {
              fetchReferralTransaction('ReferralTransaction', 'new')

            } else {
              fetchReferralTransaction('ReferralTransaction', 'old')

            }
          }

          buttons.map((item, i) => {
            if (i === index) {
              Animated.timing(buttons[index].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: buttons[index].check[0] ? 0 : 1,
              }).start()
              buttons[index].check[1](v => !v)
            } else {
              Animated.timing(buttons[i].value[0], {
                duration: ANIMATION_DURATION,
                useNativeDriver: false,
                toValue: 0,
              }).start()
              buttons[i].check[1](v => false)
            }
          })
        }

        return (
          <TouchableOpacity
            key={'button-' + index}
            style={styles.ButtonContainer}
            activeOpacity={0.75}
            ref={filterButton[index]}
            onPress={() => {
              setTimeout(() => {
                handleFilterButtonPress()
              }, 0)
            }}
          >
            <Animated.View style={styles.ButtonBackground}>
              <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</Animated.Text>
                <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                  <Icon name={'header-cross-filled'} size={13} style={styles.TableRoundButton} color={colors.palette.blue04} />
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </View>
  )
})

export const Transactions: React.FunctionComponent<TransactionsProps> = observer(props => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const [refreshing, setRefreshing] = useState(false)
  const [active, setActive] = useState(false)
  const { fetchReferralTransaction, referralTransacion, isLoading, isTransactionlistLoad } = store.ReferralStore
  const selectedTransaction = useRef(null)
  const transData = referralTransacion

  /**
   * Will show error for given key thrown by API call
   * */

  useEffect(() => {
    if (!active && isFocused) {
      // afterCreate()
      fetchReferralTransaction('ReferralTransaction')
      setActive(true)
    }
  }, [isFocused])

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchReferralTransaction('ReferralTransaction')
    setRefreshing(false)
  }

  const renderItem = useCallback((item, index) => {
    return (
      <CardView style={styles.CardContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.leftText}>{item.referralName}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ flex: 1 }}>
            <Text style={styles.leftText}>{item.bonusType}</Text>
            <Text style={styles.rightText}>{moment(item.date).format('Do MMM, YYYY HH:mm:ss')}</Text>
          </View>

          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'} {item.bonusAmount}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noInviteTransactionHeading`)}
      detail={translate(`emptyStateMessages.noInviteTransaction`)}
      lottieSource={noResultsImage}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.inviteFriendsActionText`)}
      onPress={() => { navigation.navigate('Refer & Earn') }}
    />
  )

  return (
    <View style={styles.Container}>
      <View style={styles.TransactionContainer}>

        {!isTransactionlistLoad && !refreshing ? <LoadProgress />
          : <>
            <FilterButtons
              // css={{marginBottom: 20}}
              filters={['Last 30 Days', 'Older Transactions']}
              fetchReferralTransaction={fetchReferralTransaction}
            />
            <FlatList
              onRefresh={onRefresh}
              refreshing={refreshing}
              data={transData}
              getItemLayout={getItemLayout}
              renderItem={({ item, index }) => renderItem(item, index)}
              keyExtractor={(item, index) => String(index)}
              contentContainerStyle={{ paddingHorizontal: 3 }}
              ListEmptyComponent={listEmptyComponent}
            /></>
        }

      </View>
    </View>
  )
})
