import UIKit

class HaptikLauncherViewController: UIViewController {

  static var shouldAutoDismiss = false

  override func viewDidLoad() {
    super.viewDidLoad()
    self.view.backgroundColor = .white
    self.title = ""
    print("HaptikLauncherViewController loaded")
  }

  override func viewDidAppear(_ animated: Bool) {
    super.viewDidAppear(animated)

    if HaptikLauncherViewController.shouldAutoDismiss {
      self.dismissSelf(animated: true)
    } else {
      HaptikLauncherViewController.shouldAutoDismiss = true
    }
  }

  func dismissSelf(animated: Bool) {
    self.dismiss(animated: animated) {
      print("HaptikLauncherViewController dismissed")
    }
  }
}