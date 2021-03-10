import React, { memo } from 'react'
import { useStores } from '@models'
import { assets } from '../../../poker-table-view/poker-table-view.assets'
import { styles } from '../../poker-table-main.styles'
import { CustomImage, CustomImageBackground } from '@components'

export const PokerTableStub: React.FunctionComponent = () => {
  const store = useStores()
  return (
    <CustomImageBackground
      source={assets.Background[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
      style={styles.Container}
    >
      <CustomImage
        style={styles.TableBackground}
        source={assets.Desk[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
        fadeDuration={0}
        resizeMode={'contain'}
      />
    </CustomImageBackground>
  )
}
