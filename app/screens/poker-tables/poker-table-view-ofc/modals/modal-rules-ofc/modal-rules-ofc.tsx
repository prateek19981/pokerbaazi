import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomPressable, CustomText, ModalType, SwipeModal } from '@components'

import { OFC_RULES_MODAL_HEIGHT, styles } from './modal-rules-ofc.style'
import { ModalAnimation } from '@baazi-games/rn-components-swipe-modal'
import { translate } from '@translate'
import { AdvancedPlay, BasicPlay, Scoring } from './components'

enum TAB_ITEMS_OFC_RULES {
  NONE = 'none',
  BASIC_PLAY = 'Basic Play',
  ADVANCED_PLAY ='Advanced Play',
  SCORING = 'Scoring'
}

export interface ModalRulesOFCRef {
  show: (tab: TAB_ITEMS_OFC_RULES) => void
  hide: () => void
}

const TABS = [TAB_ITEMS_OFC_RULES.BASIC_PLAY, TAB_ITEMS_OFC_RULES.ADVANCED_PLAY, TAB_ITEMS_OFC_RULES.SCORING]

export const ModalRulesOFC = memo(forwardRef((_, ref: Ref<ModalRulesOFCRef>) => {
  const infoModalRef = useRef(null)
  const [ofcRulesTab, setOfcRulesTab] = useState<string>(TAB_ITEMS_OFC_RULES.NONE)

  const hide = useRef(() => {
    infoModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setOfcRulesTab(TAB_ITEMS_OFC_RULES.NONE)
  }).current

  const show = useRef((tab: TAB_ITEMS_OFC_RULES = TAB_ITEMS_OFC_RULES.BASIC_PLAY) => {
    setOfcRulesTab(tab)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, test: () => {} }))

  const Tabs = useMemo(() => {
    return (
        <>
          <View style={styles.TabContainer}>
            {TABS.map((item) => (
              <CustomPressable useRn={true} key={`theme-tab-${item}`} style={styles.Tabs} onPress={() => setOfcRulesTab(item)}>
                <CustomText style={styles.TabItems}>{item}</CustomText>
                {item === ofcRulesTab ? <View style={styles.BlueBarView} /> : null}
              </CustomPressable>
            ))}
          </View>
        </>
    )
  }, [ofcRulesTab])

  const TabContent = useMemo(() => {
    let ContentComponent
    switch (ofcRulesTab) {
      case TAB_ITEMS_OFC_RULES.BASIC_PLAY:
        ContentComponent = BasicPlay
        break
      case TAB_ITEMS_OFC_RULES.ADVANCED_PLAY:
        ContentComponent = AdvancedPlay
        break
      case TAB_ITEMS_OFC_RULES.SCORING:
        ContentComponent = Scoring
        break
      default:
        ContentComponent = BasicPlay
    }

    return (
      <View style={styles.TabComponentContainer}>
        <View style={styles.TabComponent}>
          <ContentComponent />
        </View>
      </View>
    )
  }, [ofcRulesTab])

  if (ofcRulesTab === TAB_ITEMS_OFC_RULES.NONE) return null

  return (
      <SwipeModal
        ref={infoModalRef}
        isVisible={true}
        animationOffset={-OFC_RULES_MODAL_HEIGHT}
        tag={'ModalRulesOFC'}
        onBackdropPress={hide}
        onModalHide={onModalHide}
        showHeader={false}
        contentContainerStyle={styles.Container}
        containerStyle={styles.ModalContainer}
        modalStyle={styles.Modal}
        enableSwipe={true}
        modalType={ModalType.REANIMATED}
        inOutAnimation={ModalAnimation.SLIDE}
      >
        <View style={styles.Header}>
          <CustomText style={styles.HeaderText}>{translate('ofc.ofcRules')}</CustomText>
        </View>
        {Tabs}
        {TabContent}
      </SwipeModal>
  )
}), () => true)
