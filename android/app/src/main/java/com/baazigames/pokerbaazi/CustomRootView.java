package com.baazigames.pokerbaazi;

import android.content.Context;
import android.os.Parcelable;

import com.facebook.react.ReactRootView;
import com.livefront.bridge.Bridge;

public class CustomRootView extends ReactRootView {

  public CustomRootView(Context context) {
    super(context);
  }

  @Override
  protected Parcelable onSaveInstanceState() {
    return Bridge.saveInstanceState(this, super.onSaveInstanceState());
  }

  @Override
  protected void onRestoreInstanceState(Parcelable state) {
    super.onRestoreInstanceState(Bridge.restoreInstanceState(this, state));
  }

}
