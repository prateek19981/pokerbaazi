import React, { forwardRef, memo, useImperativeHandle, useRef, } from 'react'
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './poker-modal-rebuy.styles'
import { PokerModalRebuyProps } from './poker-modal-rebuy.props'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors } from '@theme'
import { SwipeModal } from '@components'
import { useStores } from '@models'

export const PokerModalRebuyComponent = memo(forwardRef((props: PokerModalRebuyProps, ref) => {
  const store = useStores()

  const reBuyRef = useRef(null)
  const balanceInputRef = useRef<TextInput>(null)
  const reBuyAmountRef = useRef<TextInput>(null)
  const loadingRef = useRef<View>(null)
  const mainContentRef = useRef<View>(null)
  const countDownRef = useRef<TextInput>(null)
  const circularProgressRef = useRef<AnimatedCircularProgress>(null)

  const reBuyData = useRef({
    reBuyMessageMessage: '',
    reserveTimer: 0,
  }).current

  const setReBuyData = useRef((reBuyMessageMessage, reserveTimer) => {
    reBuyData.reBuyMessageMessage = reBuyMessageMessage
    reBuyData.reserveTimer = reserveTimer
  }).current

  const setCountDown = useRef(value => {
    countDownRef.current && countDownRef.current.setNativeProps({ text: `${value}` })
    circularProgressRef.current.animate(100 * value / reBuyData.reserveTimer, 500)
  }).current

  const onCloseModal = () => {
    store.PokerTables.setShowReBuy({ isVisible: false })
  }

  useImperativeHandle(ref, () => ({
    show: reBuyRef.current.show,
    hide: reBuyRef.current.hide,
    setReBuyData,
    setCountDown
  }))

  return (
    <SwipeModal
      ref={reBuyRef}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      containerStyle={styles.Modal}
    >
      <View ref={loadingRef} style={styles.LoaderContainer}>
        <ActivityIndicator size={'large'}/>
      </View>
      <View ref={mainContentRef} style={styles.Container}>
        <View style={styles.Header}>
          <View style={styles.Nodge} />
          <Text style={styles.Title}>Re-buy</Text>
        </View>
        <View style={styles.ContentContainer}>
          <View style={styles.BalanceContainer}>
            <View style={styles.BalanceView}>
              <Text style={styles.Balance}>Balance : </Text>
              <TextInput
                ref={balanceInputRef}
                editable={false}
                underlineColorAndroid={null}
                style={[styles.Balance, styles.BalanceAmt]}
              />
            </View>
            <View>
              <AnimatedCircularProgress
                rotation={0}
                size={40}
                width={2}
                fill={100}
                prefill={100}
                tintColor={colors.palette.blue06}
                backgroundColor={colors.palette.black1A}
              />
              <TextInput
                ref={countDownRef}
                style={styles.ProgressNumber}
                pointerEvents={'none'}
                editable={false}
                underlineColorAndroid={null}
              />
            </View>
          </View>
          <View style={styles.TopUpContainer}>
            <Text style={styles.TopUpTitleText}>Re-buy Cost:</Text>
            <TextInput
              ref={reBuyAmountRef}
              editable={false}
              underlineColorAndroid={null}
              style={[styles.TopUpText, styles.TopUpAmt]}
            />
          </View>
          {/*   : ( */}
          {/*   <View> */}
          {/*     <View style={styles.TopUpDoubleContainer}> */}
          {/*       <Text style={styles.TopUpTitleText}> Re-buy Cost:</Text> */}
          {/*       <Text style={[styles.TopUpText, styles.TopUpAmt]}>2,500 (10K Chips)</Text> */}
          {/*     </View> */}
          {/*     <View style={[styles.TopUpDoubleContainer, styles.DoubleRebuyContainer]}> */}
          {/*       <Text style={styles.TopUpTitleText}>Double Re-buy Cost:</Text> */}
          {/*       <Text style={[styles.TopUpText, styles.TopUpAmt]}>5,000 (20K Chips)</Text> */}
          {/*     </View> */}
          {/*   </View> */}
          {/* )} */}

          {/* {routeKey === 'Re-buy' ? ( */}
          {/*  <View style={styles.TopUpButtonContainer}> */}
          {/*    <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}> */}
          {/*      <Text style={styles.TopUpButtonText}>Rebuy</Text> */}
          {/*    </TouchableOpacity> */}
          {/*  </View> */}
          {/* ) : ( */}
          {/*  <View style={styles.TopUpDoubleButtonContainer}> */}
          {/*    <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={sendRebuyReq}> */}
          {/*      <Text style={styles.TopUpButtonText}>Rebuy</Text> */}
          {/*    </TouchableOpacity> */}
          {/*    <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}> */}
          {/*      <Text style={styles.TopUpButtonText}>Double Rebuy</Text> */}
          {/*    </TouchableOpacity> */}
          {/*  </View> */}
          {/* )} */}
        </View>
      </View>
    </SwipeModal>
  )
}))
