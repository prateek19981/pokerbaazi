import React, { FunctionComponent as Component, memo, useCallback, useState } from 'react'
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './table-modal-topup.styles'
import { RangeSlider, SwipeModal } from '../../components'
import { debounce } from 'lodash'
import { colors } from '@theme'
import { ModalTopUpProps } from './table-modal-topup.props'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const chips = require('./assets/chips.png')

const maxValue = 40000
const maxValueStr = '40000'
const minValue = 4000
const minValueStr = '4000'
const minBuyin = 200
const maxBuyin = 400
Image.resolveAssetSource(sliderThumb)

export const TableModalTopup: Component<ModalTopUpProps> = memo(
  observer(props => {
    const { visible, onCloseModal, tableId, balance = '24.52K', title = '(NLH)' } = props
    const [sliderContent, setSliderContent] = useState(minValueStr)
    const navigation = useNavigation()
    const store = useStores()
    const table = store.GameTables.get(tableId)
    const userInfo = store.UserInfoStore
    const onPressTopUp = async () => {
      console.log(tableId)
      // await table.topUpUserChips(Number(sliderContent))
      // visible &&  onCloseModal && onCloseModal()
    }

    const setSliderValue = (value: number) => {
      setSliderContent(value + '')
    }

    const changeText = (value: string | any | ((prevState: string) => string)) => {
      if (value.length < sliderContent.length || /^\d*$/.test(value)) {
        if (value >= maxValueStr) {
          setSliderContent(maxValueStr)
        } else {
          setSliderContent(value)
        }
      }
    }

    return (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={visible && onCloseModal}
        onModalHide={visible && onCloseModal}
        showHeader={false}
        containerStyle={{ justifyContent: 'flex-end' }}
      >
        <View style={styles.Container}>
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <View style={styles.TitleContainer}>
              <Image source={chips} />
              <Text style={styles.Title}>
                {minBuyin}/{maxBuyin}
                {title}
              </Text>
            </View>
          </View>
          <View style={styles.ContentContainer}>
            <View style={styles.AddCashBalanceContainer}>
              <View style={styles.BalanceContainer}>
                <Text style={styles.Balance}>Balance : </Text>
                <Text style={[styles.Balance, styles.fs17]}>{userInfo.userBalance}</Text>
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
                value={sliderContent}
              />
            </View>
            <View style={styles.SliderContainer}>
              <RangeSlider
                horizontal={true}
                type={'value'}
                sliderMin={minValue}
                sliderMax={maxValue}
                step={maxBuyin}
                handleSize={20}
                barWidth={10}
                snapping={true}
                activeColor={colors.palette.black27}
                inActiveColor={colors.palette.yellow42}
                value={+sliderContent}
                onValueChange={(value: any) => {
                  setSliderValue(value)
                }}
                debounceDelay={50}
              />
              <View style={styles.BuyInLabelContainer}>
                <Text style={styles.BuyInLabel}>{minValue}</Text>
                <Text style={styles.BuyInLabel}>{maxValue}</Text>
              </View>
            </View>

            <View style={styles.TopUpButtonContainer}>
              <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={onPressTopUp}>
                <Text style={styles.TopUpButtonText}>Top-up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SwipeModal>
    )
  }),
)
