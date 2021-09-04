import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, FlatList, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, GenericErrorLottie, LoadProgress } from '@components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { Device, images } from '@utils'
import moment from 'moment'
import { translate } from '@translate'
import { config } from '@config'

import { styles } from './transaction-raf.styles'

const ANIMATION_DURATION = 250

const ITEM_HEIGHT = 125

export interface TransactionsProps {
  onPressRCBIcon: () => void,
  onPressCommissionIcon: () => void,
  tabChange: (tabName) => void,
  activeTab: string
  isRefreshing: boolean
  setRefreshing: (value) => void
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
          outputRange: [colors.palette.grey9E, buttons[index].check[1] && colors.palette.blue04],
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
              buttons[i].check[1](() => false)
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
                  <Icon
                    name={'header-cross-filled'}
                    size={13}
                    style={styles.TableRoundButton}
                    color={colors.palette.blue04}
                  />
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </TouchableOpacity>
        )
      })}
    </View>
  )
})

export const Transactions: React.FunctionComponent<TransactionsProps> = observer((props) => {
  const store = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const { fetchReferralTransaction, referralTransaction } = store.ReferralStore
  const { onPressCommissionIcon, onPressRCBIcon, tabChange, activeTab, setRefreshing, isRefreshing } = props

  /**
   * Will show error for given key thrown by API call
   * */

  useEffect(() => {
    if (activeTab === 'Transactions') {
      (async () => {
        setIsLoading(true)
        await fetchReferralTransaction('ReferralTransaction')
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (isLoading) return
    if (isRefreshing) {
      (async () => {
        await fetchReferralTransaction('ReferralTransaction')
        setRefreshing(false)
      })()
    }
  }, [isRefreshing])

  const renderButton = (title, onPress) => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={styles.rightText}>{title} </Text>
        <TouchableOpacity onPress={onPress} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
          <Icon name="info-icon-big" color={colors.palette.blue67} size={10} />
        </TouchableOpacity>
      </View>
    )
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
            <Text style={styles.BalanceText}>
              {'\u20B9'} {item.bonusAmount}
            </Text>
            {item.coinType === 'RCB'
              ? renderButton('RCB', onPressRCBIcon)
              : renderButton('Commision Balance', onPressCommissionIcon)}
          </View>
        </View>
      </CardView>
    )
  }, [])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <View style={styles.MV10}>
      <GenericErrorLottie
        title={translate(`emptyStateMessages.noInviteTransactionHeading`)}
        detail={translate(`emptyStateMessages.noInviteTransaction`)}
        lottieSource={images['image_no_private_tables']}
        isLottie={false}
        isImage={true}
        actionText={translate(`emptyStateMessages.inviteFriendsActionText`)}
        onPress={() => {
          tabChange('ReferAndEarn')
        }}
      />
    </View>
  )

  return (
    <>
      <View style={styles.Container}>
        <View style={styles.TransactionContainer}>
          {isLoading && !isRefreshing ? (
            <View style={styles.LoaderContainer}>
              <LoadProgress />
            </View>
          ) : (
            <>
              {referralTransaction.length ? (
                <FilterButtons
                  filters={['Last 30 Days', 'Older Transactions']}
                  fetchReferralTransaction={fetchReferralTransaction}
                />
              ) : null}
              <FlatList
                data={referralTransaction}
                getItemLayout={getItemLayout}
                renderItem={({ item, index }) => renderItem(item, index)}
                keyExtractor={(item, index) => String(index)}
                contentContainerStyle={{ paddingHorizontal: 3 }}
                ListEmptyComponent={listEmptyComponent}
              />
            </>
          )}
        </View>
      </View>
    </>
  )
})
