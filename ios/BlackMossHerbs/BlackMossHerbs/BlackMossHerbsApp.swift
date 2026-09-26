import SwiftUI

extension Notification.Name {
    static let checkoutSucceeded = Notification.Name("checkoutSucceeded")
    static let checkoutCancelled = Notification.Name("checkoutCancelled")
}

@main
struct BlackMossHerbsApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
                .onOpenURL { url in
                    guard url.scheme == "blackmossherbs" else { return }
                    switch url.host {
                    case "checkout-success":
                        NotificationCenter.default.post(name: .checkoutSucceeded, object: nil)
                    case "checkout-cancelled":
                        NotificationCenter.default.post(name: .checkoutCancelled, object: nil)
                    default:
                        break
                    }
                }
        }
    }
}
