import React, { memo } from 'react'
import { View, TextStyle } from 'react-native'
import { CustomFastText, CustomShadowedView } from '@components'
import { styles } from './m-site-section-table.styles'

export interface MSiteSectionTableProps {
  section: any
  navigateTo: FunctionType
}

const MSiteSectionTableComponent = (props: MSiteSectionTableProps) => {
  const { section } = props

  if (section.body?.bodyTable) {
    const { bodyTable } = section.body

    const customWidth: TextStyle = {
      width: `${100 / bodyTable.columnCount}%`,
    }

    const renderItem = ({ item, index }) => (
      <View style={[styles.TableRowContainer, bodyTable.tableStyle?.tableRowContainerStyle]}>
        {item.map((text, i) => (
          <CustomFastText key={`${text}-${index}-${i}`} style={[styles.TableRowText, bodyTable.tableStyle?.tableRowTextStyle, customWidth]}>
            {text}
          </CustomFastText>
        ))}
      </View>
    )
    const ListHeaderComponent = ({ tableHeader }) => {
      return (
        <View style={[styles.TableHeaderRowContainer, bodyTable.tableStyle?.tableHeaderRowContainerStyle]}>
          {tableHeader.map((text) => (
            <CustomFastText key={text} style={[styles.TableHeaderRowText, bodyTable.tableStyle?.tableHeaderRowTextStyle, customWidth]}>
              {text}
            </CustomFastText>
          ))}
        </View>
      )
    }

    return (
      <View style={[styles.Container, bodyTable.tableStyle?.containerStyle]}>
        <CustomShadowedView style={styles.ShadowContainer}>
          <ListHeaderComponent tableHeader={bodyTable.tableHeader} />
          {bodyTable.tableContent.map((item, index) => renderItem({ item, index }))}
        </CustomShadowedView>
      </View>
    )
  }
  return null
}

export const MSiteSectionTable = memo(MSiteSectionTableComponent)
