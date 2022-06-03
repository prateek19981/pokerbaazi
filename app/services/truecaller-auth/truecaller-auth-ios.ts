import { useState } from 'react';
import { Alert, NativeEventEmitter, NativeModules } from 'react-native'

import { CONSTANTS } from './constants';

export const DEFAULT_ERROR = 'Not supported'

const TruecallerAuth = NativeModules.TruecallerAuthModule
const EventEmitter = new NativeEventEmitter(NativeModules.TruecallerAuthModule)


enum TRUECALLER_ERROR_CODES {
    SDK_NOT_SUPPORTED = 'SDK not Supported',
    TRUECALLER_NOT_INSTALLED = 'Truecaller is Not Installed',
    IOS_NOT_SUPPORTED = 'IOS not Supported'
}

enum TRUECALLER_SUCCESS_CODES {
    SDK_INITIALIZATION_SUCCESS = 'SDK initialization successful',
}

const TRUECALLER = {};
export const TRUECALLEREvent = {
    TrueProfileResponse: 'didReceiveTrueProfileResponse',
    TrueProfileResponseError: 'didReceiveTrueProfileResponseError',
    IsSDKSupportedError: 'didReceiveSDKSupportedResponseError',
    IsSDKSupportedResponse: 'didReceiveSDKSupportedResponse'
};

TruecallerAuth.on = (event, callback) => {
    if (!Object.values(TRUECALLEREvent).includes(event)) {
        throw new Error(`Invalid TRUECALLEREvent event`);
    };
    return EventEmitter.addListener(event, callback);
};

export const useTruecallerAuthIOS = () => {
    const [authData, setAuthData] = useState<string | Record<any,any> | any>('')
    const [authError, setAuthError] = useState<string | any>('')
    const [isUsable, setIsUsable] = useState<string | Record<any,any> | any>(false)
    const [isUsableError, setIsUsableError] = useState<string | any>('')

    TruecallerAuth.on(TRUECALLEREvent.TrueProfileResponse, (profile) => {
        // console.log(" log profile ====> ", profile);
        // Alert.alert('profile auth data===> ', JSON.stringify(profile))
        setAuthData(profile)
        setAuthError('')
    });

    TruecallerAuth.on(TRUECALLEREvent.TrueProfileResponseError, (error) => {
        // Alert.alert('profile response error===> ', JSON.stringify(error))
        setAuthData('')
        const err = error[Object.keys(error)[0]]
        setAuthError(err)
    });

    TruecallerAuth.on(TRUECALLEREvent.IsSDKSupportedResponse, (profile) => {
        // Alert.alert('IsSDKSupportedResponse===> ', JSON.stringify(profile))
        // console.log(" profile ===>", profile)
        // if(profile === TRUECALLER_SUCCESS_CODES.SDK_INITIALIZATION_SUCCESS){
            setIsUsable(true)
        // }else{
        //     setIsUsable(false)
        // }
    })

    TruecallerAuth.on(TRUECALLEREvent.IsSDKSupportedError, (error) => {
        // Alert.alert('IsSDKSupportedError===> ', JSON.stringify(error))
        setIsUsable(false)
        const err = error[Object.keys(error)[0]]
        setIsUsableError(err)
    })


    const authenticate = () => {
        if(isUsable) {
            TruecallerAuth.requestTrueProfile();
        }
    }

    const isSDKUsable: () => void = () => {
        if( NativeModules.TruecallerAuthModule){
            const appKey = CONSTANTS.APP_KEY
            const appLinks = CONSTANTS.APP_LINKS
            TruecallerAuth.initializeClientIOS(appKey, appLinks)
        } else{
           setIsUsable(false)
           setIsUsableError(DEFAULT_ERROR)
        }
    }

    return [isSDKUsable, authenticate, isUsable, isUsableError, authData, authError]
}
