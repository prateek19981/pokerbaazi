import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'

import { CustomFastText, CustomImageBackground, SwipeModal } from '@components'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images } from '@utils'
import { useStores } from '@models'

import { AppLanguage } from '../../../../models/app-state'

import { styles } from './poker-modal-review-hand-ranking.styles'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ReviewHandRankingProps {
}

const TOOLTIP_TEXT = {
  reviewRanking: {
    hi: 'tutorial.reviewHandRankingInHindi',
    en: 'tutorial.reviewHandRankingInEnglish'
  },
  observeHandStrenth: {
    hi: 'tutorial.observeHandStrengthInHindi',
    en: 'tutorial.observeHandStrengthInEnglish'
  }
}

export const PokerModalReviewHandRanking = observer(
  forwardRef((props: ReviewHandRankingProps, ref) => {
    const store = useStores()
    const [text, showText] = useState('')

    const { appLanguage } = store.AppStateStore
    const reviewHandRankingRef = useRef(null)

    const show = useRef((params) => {
      const text = params.text
      showText(text)
      reviewHandRankingRef.current?.show()
    }).current

    const hide = useRef(() => {
      reviewHandRankingRef.current?.hide()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerModalReviewHandRanking'}
        ref={reviewHandRankingRef}
        animationOffset={-500}
        modalStyle={styles.Modal}
        showHeader={false}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        backdropColor={colors.transparent}
        containerStyle={styles.Container}
        slideDirection={'bottom'}
      >
        <CustomImageBackground source={images.image_review_hand_ranking} contentFit={'contain'} style={styles.TextContainer}>
          <CustomFastText style={styles.HandRankingText}>
            {translate(appLanguage === AppLanguage.HINDI ? TOOLTIP_TEXT[text]?.hi : TOOLTIP_TEXT[text]?.en)}
          </CustomFastText>
        </CustomImageBackground>
      </SwipeModal>
    )
  })
)

PokerModalReviewHandRanking.displayName = 'PokerModalReviewHandRanking'
