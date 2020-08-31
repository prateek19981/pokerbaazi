import React, { FunctionComponent as Component, memo, useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './table-modal-topup.styles'
import { RangeSlider, SwipeModal } from '@components'
import { debounce } from 'lodash'
import { colors } from '@theme'
import { ModalTopUpProps } from './table-modal-topup.props'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { convertNumberToCommasKLC } from '@utils'

const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const chips = require('./assets/chips.png')

Image.resolveAssetSource(sliderThumb)

export const TableModalTopup: Component<ModalTopUpProps> = memo(
  observer(props => {
    const { visible, onCloseModal, tableId, title = '(NLH)' } = props
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const navigation = useNavigation()
    const store = useStores()
    const table = store.GameTables.get(tableId)
    const { topUpLoad, balance, minBuyIn, maxBuyIn, bigBlind } = table || {}
    const [sliderContent, setSliderContent] = useState(minBuyIn || 0)

    useEffect(() => {
      if (topUpLoad !== undefined) {
        setIsLoading(false)
      }
    }, [topUpLoad])

    const onPressTopUp = async () => {
      await table.topUpUserChips(Number(sliderContent))
      visible && onCloseModal && onCloseModal()
    }

    const setSliderValue = (value: number) => {
      setSliderContent(value)
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      if (value.length < sliderContent.toString().length || /^\d*$/.test(value)) {
        if (+value >= maxBuyIn) {
          setSliderContent(maxBuyIn)
        } else {
          setSliderContent(value)
        }
      }
    }
    useEffect(() => {
      if (visible && table) {
        table.getUserTopUpAvailability(table.seatId)
      }
    }, [table, visible])

    return (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={visible && onCloseModal}
        onModalHide={visible && onCloseModal}
        showHeader={false}
        containerStyle={{ justifyContent: 'flex-end' }}
      >
        <View style={styles.Container}>
          {!isLoading ? (
            <View>
              <View style={styles.Header}>
                <View style={styles.Nodge} />
                <View style={styles.TitleContainer}>
                  <Image source={chips} />
                  <Text style={styles.Title}>
                    {minBuyIn}/{maxBuyIn}
                    {title}
                  </Text>
                </View>
              </View>
              <View style={styles.ContentContainer}>
                <View style={styles.AddCashBalanceContainer}>
                  <View style={styles.BalanceContainer}>
                    <Text style={styles.Balance}>Balance : </Text>
                    <Text style={[styles.Balance, styles.fs17]}>{convertNumberToCommasKLC(balance)}</Text>
                  </View>
                  <View style={styles.AddCashContainer}>
                    <TouchableOpacity
                      activeOpacity={0.3}
                      style={styles.AddCashButton}
                      onPress={() => {
                        visible && onCloseModal && onCloseModal()
                        navigation.navigate('CashierAddCash', { goBackRoute: 'Table Modals' })
                      }}
                    >
                      <Text style={styles.SmallText}>ADD CASH</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.TopUpContainer}>
                  <Text style={styles.TopUpText}>Top-up to</Text>
                  <TextInput
                    style={styles.TopUpInput}
                    onChangeText={text => changeText(text)}
                    keyboardType="number-pad"
                    maxLength={5}
                    returnKeyType={'done'}
                    value={sliderContent.toString()}
                  />
                </View>
                <View style={styles.SliderContainer}>
                  <RangeSlider
                    horizontal={true}
                    type={'value'}
                    sliderMin={minBuyIn}
                    sliderMax={maxBuyIn}
                    step={bigBlind}
                    handleSize={20}
                    barWidth={10}
                    snapping={true}
                    activeColor={colors.palette.black27}
                    inActiveColor={colors.palette.yellow42}
                    value={sliderContent}
                    onValueChange={(value: any) => {
                      setSliderValue(value)
                    }}
                    debounceDelay={50}
                  />
                  <View style={styles.BuyInLabelContainer}>
                    <Text style={styles.BuyInLabel}>{minBuyIn}</Text>
                    <Text style={styles.BuyInLabel}>{maxBuyIn}</Text>
                  </View>
                </View>

                <View style={styles.TopUpButtonContainer}>
                  <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={onPressTopUp}>
                    <Text style={styles.TopUpButtonText}>Top-up</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.LoaderContainer}>
              <ActivityIndicator size="large" />
            </View>
          )}
        </View>
      </SwipeModal>
    )
  }),
)
