import React, { FC, useCallback } from 'react'
import { CustomFlatList, CustomImage, CustomText, CustomView } from '@components'
import { getImage } from '@assets'
import { styles } from './psl-home.styles'
import { IPSLQualifier } from '@models'
import { observer } from 'mobx-react-lite'
import { ListRenderItem } from 'react-native'

interface EmptyListComponentProps {
  title: string
  subtitle: string
}

const EmptyListComponent: FC<EmptyListComponentProps> = React.memo(
  ({ title, subtitle }): React.JSX.Element => (
    <CustomView style={styles.EmptyListWrap}>
      <CustomImage source={getImage('psl_star_badge')} style={styles.EmptyListImage} />
      <CustomText style={styles.EmptyTextTitle}>{title}</CustomText>
      <CustomText style={styles.EmptyTextSubTitle}>{subtitle}</CustomText>
    </CustomView>
  )
)

export const PSLMatches: FC = observer((): React.JSX.Element => {
  const renderItem: ListRenderItem<IPSLQualifier> = useCallback(() => <></>, [])
  return (
    <>
      <CustomFlatList
        bounces={false}
        data={[]}
        ListEmptyComponent={<EmptyListComponent title={'Coming Soon'} subtitle={'Come back later for more details!'} />}
        renderItem={renderItem}
        style={styles.QualifierListContainer}
        contentContainerStyle={styles.QualifierContainer}
      />
    </>
  )
})
