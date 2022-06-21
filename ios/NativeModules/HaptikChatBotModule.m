#import "React/RCTBridgeModule.h"

@interface RCT_EXTERN_MODULE(HaptikChatBot, NSObject)

  RCT_EXTERN_METHOD(startChat: (NSDictionary *) options)

  RCT_EXTERN_METHOD(startChatGuest)

  RCT_EXTERN_METHOD(logout)

@end



