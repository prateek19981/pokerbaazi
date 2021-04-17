#import "HanselModule.h"

@implementation HanselModule

// To export a module named Hansel
RCT_EXPORT_MODULE(Hansel);

RCT_EXPORT_METHOD(logEvent: (NSString* _Nonnull) eventName andVendor: (NSString* _Nonnull) vendor withProperties: (NSDictionary* _Nullable) properties) {
  [HanselTracker logEvent:eventName andVendor:vendor withProperties:properties];
}
@end
