//
//  AppUtil.m
//  PokerBaazi
//
//  Created by Mohit Chandnani on 09/08/22.
//

#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(AppUtil, NSObject)

RCT_EXTERN_METHOD(setDefaultIcon: withResolver:(RCTPromiseResolveBlock)resolve withRejecter:(RCTPromiseRejectBlock)reject)
RCT_EXTERN_METHOD(setNewIcon: withResolver:(RCTPromiseResolveBlock)resolve withRejecter:(RCTPromiseRejectBlock)reject)

@end
