import React,{Dispatch, useEffect, useState} from 'react'
import {View, Text} from 'react-native'
import DropDownPicker from 'react-native-dropdown-picker';
import { observer } from 'mobx-react-lite';

import { styles } from './filters.styles';

type FilterItem = {
    value: string,
    label: string
}

type FilterProps = {
    blinds: Array<string>
    fromValue: string,
    setFromValue: Dispatch<SetStateCallback<null | any>>
    toValue: string
    setToValue: Dispatch<SetStateCallback<null | any>>
}

type SetStateCallback<S> = ((prevState: S) => S);


export const BlindsFilter = observer((props: FilterProps) => {
    const {blinds, fromValue, setFromValue, toValue, setToValue} = props
    const [pickerItems, setPickerItems] = useState([])
    const [fromStake, setFromStake] = useState<FilterItem>()
    const [isFromActive, setIsFromActive] = useState(false)
    const [toStake, setToStake] = useState<FilterItem>()
    const [isToActive, setIsToActive] = useState(false)

    useEffect(() => {
        const tempPickerItems = blinds.map(item => {
            return {
                value: item,
                label: item
            }
        })
        setPickerItems(tempPickerItems)
    }, [blinds])

    const setOpenFrom = () => {
        if(isToActive) {
            setIsToActive(false);
        }
        setIsFromActive(!isFromActive)
    }
    const setOpenTo = () => setIsToActive(!isToActive)

    const RenderFromPicker = () => (
        <DropDownPicker
        open={isFromActive}
        value={fromValue}
        items={pickerItems}
        setOpen={setOpenFrom}
        setValue={setFromValue}
        onSelectItem={(item ) => setFromStake(item)}
        showTickIcon={false}
        closeOnBackPressed={true}
        dropDownContainerStyle={styles.DropDownContentContainer}
        style={styles.DropDownContainer}
        listItemContainerStyle={styles.ListItemContainer}
        labelStyle={styles.LabelText}
        />
    )

    const RenderToPicker = () => (
        <DropDownPicker
        open={isToActive}
        value={toValue}
        items={pickerItems}
        setOpen={setOpenTo}
        setValue={setToValue}
        onSelectItem={(item ) => setToStake(item)}
        showTickIcon={false}
        closeOnBackPressed={true}
        dropDownContainerStyle={styles.DropDownContentContainer}
        style={styles.DropDownContainer}
        listItemContainerStyle={styles.ListItemContainer}
        labelStyle={styles.LabelText}
        />
    )
    
    return(
        <View style={styles.BlindContainer}>
            {
                pickerItems?.length ?
                <>
                    <View>
                        <Text style={styles.BlindFromText}>
                            From
                        </Text>
                        <View style={styles.FromPickerContainer}>
                            <RenderFromPicker />
                        </View>
                    </View>
                    <View style={[styles.BlindToContainer, isFromActive ? styles.BlindToInactive: {}]}>
                        <Text style={styles.BlindFromText}>
                            To
                        </Text>
                        <View style={styles.FromPickerContainer}>
                            <RenderToPicker />
                        </View>
                    </View>
                </> : null
            }
        </View>
    )
});