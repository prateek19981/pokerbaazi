//
//  RNChangeIconModule.m
//  PokerBaazi
//
//  Created by Nitin Tayal on 29/10/24.
//

#import <Foundation/Foundation.h>

#import "RNChangeIconModule.h"

@implementation RNChangeIconModule
RCT_EXPORT_MODULE(RNChangeIcon); // The name we'll be using at JS side

+ (BOOL)requiresMainQueueSetup {
    return NO;
}

RCT_REMAP_METHOD(getIcon, resolver:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject) {
    dispatch_async(dispatch_get_main_queue(), ^{
        NSString *currentIcon = [[UIApplication sharedApplication] alternateIconName];
        NSLog(@"Current Icon: %@", currentIcon ? currentIcon : @"Default");
        // Return the value as is.
        // - string: alternate app icon
        // - nil: primary (a.k.a. AppIcon) app icon
      if (currentIcon) {
        resolve(currentIcon); // AppIcon-Black, AppIcon-Premium
      } else {
        resolve(@"AppIcon");
      }
    });
}

RCT_REMAP_METHOD(changeIcon, iconName:(NSString *)iconName resolver:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject) {
    dispatch_async(dispatch_get_main_queue(), ^{
        NSError *error = nil;

        if ([[UIApplication sharedApplication] supportsAlternateIcons] == NO) {
            NSLog(@"Error: Alternate icons not supported.");
            reject(@"Error", @"IOS:NOT_SUPPORTED", error);
            return;
        }

        NSString *currentIcon = [[UIApplication sharedApplication] alternateIconName];
        NSLog(@"Attempting to change icon. Current Icon: %@, New Icon: %@", currentIcon ? currentIcon : @"Default", iconName);

        if ([iconName isEqualToString:currentIcon]) {
            NSLog(@"Error: Icon already in use.");
            reject(@"Error", @"IOS:ICON_ALREADY_USED", error);
            return;
        }

        NSString *newIconName;
        if (iconName == nil || [iconName length] == 0 || [iconName isEqualToString:@"Default"]) {
            newIconName = nil;
            NSLog(@"Changing to default icon.");
            resolve(@"Default");
        } else {
            newIconName = iconName;
            NSLog(@"Changing to icon: %@", newIconName);
            resolve(newIconName);
        }

        [[UIApplication sharedApplication] setAlternateIconName:newIconName completionHandler:^(NSError * _Nullable error) {
            if (error) {
                NSLog(@"Error changing icon: %@", error.localizedDescription);
                reject(@"Error", error.localizedDescription, error);
            } else {
                NSLog(@"Successfully changed icon to: %@", newIconName ? newIconName : @"Default");
            }
        }];
    });
}

@end
