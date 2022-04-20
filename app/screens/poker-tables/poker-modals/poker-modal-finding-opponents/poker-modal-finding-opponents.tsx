import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, View } from 'react-native'
import { styles } from './poker-modal-finding-opponents.style'
import { CustomImage, LottieView } from '@components'
import findingOpponents from './finding-opponent-lottie.json'
import { PokerModalFindingOpponentsProps } from './poker-modal-finding-opponents.props'
import { Device, images } from '@utils'

export const PokerModalFindingOpponents: React.FunctionComponent<PokerModalFindingOpponentsProps> = memo(
  forwardRef((props, ref) => {
    const containerRef = useRef<View>(null)
    const waitingTextRef = useRef<TextInput>(null)
    const waitingTimer = useRef(null)
    const handIdRef = useRef(null)
    const isVisible = useRef(false)

    const show = useRef(() => {
      if (!isVisible.current) {
        isVisible.current = true
        containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        if (!waitingTimer.current) {
          waitingTimer.current = setTimeout(() => {
            waitingTextRef.current && waitingTextRef.current.setNativeProps({ opacity: 1 })
          }, 3000)
        }
      }
    }).current

    const hide = useRef(() => {
      if (isVisible.current) {
        isVisible.current = false
        containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
        clearTimeout(waitingTimer.current)
        waitingTimer.current = null
        waitingTextRef.current && waitingTextRef.current.setNativeProps({ opacity: 0 })
      }
    }).current

    const updateHandId = useRef((text:string) => {
      handIdRef.current && handIdRef.current.setNativeProps({ text })
    }).current

    useImperativeHandle(ref, () => ({ show, hide, updateHandId }))

    return (
      <>
      <View ref={containerRef} style={styles.Container}>
        <LottieView
          autoPlay={true}
          loop={true}
          source={findingOpponents}
          style={styles.FindingLottie}
        />
        {/*<View style={styles.ZoomLogoView}>*/}
        {/*  <CustomImage source={images['zoom_logo']} style={styles.ZoomLogo}/>*/}
        {/*  <Text style={styles.Heading}>forwarding</Text>*/}
        {/*</View>*/}
        {/*<Text style={styles.SubHeading}>Searching for players...</Text>*/}
        <TextInput
          ref={waitingTextRef}
          editable={false}
          style={styles.WaitingTextStyle}
          underlineColorAndroid={null}
          defaultValue={''}
        />
      </View>
        {(Device.isDebug || Device.isStaging) && <TextInput
          ref={handIdRef}
          editable={false}
          style={styles.HandIdTextStyle}
          underlineColorAndroid={null}
        />}
      </>
    )
  }),
  () => true,
)
