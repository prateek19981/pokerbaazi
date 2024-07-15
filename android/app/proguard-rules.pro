# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:

-dontwarn io.branch.**
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }
-keep public class com.dylanvann.fastimage.* {*;}
-keep public class com.dylanvann.fastimage.** {*;}
-keep public class * implements com.bumptech.glide.module.GlideModule
-keep public class * extends com.bumptech.glide.module.AppGlideModule
-keep public enum com.bumptech.glide.load.ImageHeaderParser$** {
  **[] $VALUES;
  public *;
}

# react-native-svg
-keep public class com.horcrux.svg.** {*;}

-keep class com.google.android.gms.** { *; }
-keep class com.google.android.gms.ads.identifier.AdvertisingIdClient {
  com.google.android.gms.ads.identifier.AdvertisingIdClient$Info getAdvertisingIdInfo(android.content.Context);
}
-keep class com.google.android.gms.ads.identifier.AdvertisingIdClient$Info {
  java.lang.String getId(); boolean isLimitAdTrackingEnabled();
}

# react-native-view-pdf
-keep class com.shockwave.**

# react-native-reanimated
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# Branch - Support for Huawei devices without Google Mobile Services
-keep class com.huawei.hms.ads.** { *; }
-keep interface com.huawei.hms.ads.** { *; }

# Branch - Facebook SDK to support deep linking through Facebook ads
-keep class com.facebook.applinks.** { *; }
-keepclassmembers class com.facebook.applinks.** { *; }
-keep class com.facebook.FacebookSdk { *; }

# react-native-skia
-keep public class com.shopify.reactnative.skia.* {*;}

#Razorpay
-keepattributes *Annotation*
-dontwarn com.razorpay.**
-keep class com.razorpay.** {*;}
-optimizations !method/inlining/
-keepclasseswithmembers class * {
  public void onPayment*(...);
}

# Please add these rules to your existing keep rules in order to suppress warnings.
# This is generated automatically by the Android Gradle plugin.
-dontwarn in.juspay.hyperapay.APayBridge
-dontwarn in.juspay.hyperapayupi.APayUPIBridge
-dontwarn in.juspay.hypercheckoutlite.HyperCheckoutLite
-dontwarn in.juspay.hypergpay.GPayBridge
-dontwarn in.juspay.hypergpayintl.GPayIntlBridge
-dontwarn in.juspay.hyperlottie.LottieAnimation
-dontwarn in.juspay.hypernfc.NfcBridge
-dontwarn in.juspay.hyperpaypal.PaypalBridge
-dontwarn in.juspay.hyperpayu.PayUBridge
-dontwarn in.juspay.hyperqr.QrBridge
-dontwarn in.juspay.hypersimpl.SimplBridge
-dontwarn in.juspay.hyperupi.UPIBridge
-dontwarn in.juspay.mobility.app.MobilityAppBridge
-dontwarn in.juspay.mobility.customer.MobilityCustomerBridge
-dontwarn in.juspay.mobility.driver.MobilityDriverBridge
-dontwarn kotlinx.parcelize.Parcelize
-dontwarn proguard.annotation.Keep
-dontwarn proguard.annotation.KeepClassMembers
-dontwarn in.juspay.hypertrident.TridentBridge


# react-native-hyperkyc-sdk
-dontwarn co.hyperverge.hvnfcsdk.adapters.HVNFCAdapter
-dontwarn co.hyperverge.hvnfcsdk.listeners.NFCParserStatus
-dontwarn co.hyperverge.hvnfcsdk.model.HVNFCError
-dontwarn co.hyperverge.hvnfcsdk.views.ProgressWheel
