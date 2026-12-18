// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
import SwiftUI
import WebKit

private let host = "radio.invalid"
private func allowed(_ url: URL?) -> Bool {
    guard let u = url else { return false }
    return u.scheme == "https" && u.host == host && (u.port == nil || u.port == 443) && u.user == nil
}
final class Gate: NSObject, WKNavigationDelegate {
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(allowed(action.request.url) ? .allow : .cancel)
    }
}
struct RadioView: UIViewRepresentable {
    let browser: WKWebView
    func makeCoordinator() -> Gate { Gate() }
    func makeUIView(context: Context) -> WKWebView {
        browser.navigationDelegate = context.coordinator
        browser.load(URLRequest(url: URL(string: "https://" + host + "/")!))
        return browser
    }
    func updateUIView(_ view: WKWebView, context: Context) {}
}
@main struct Orion: App {
    @Environment(\.scenePhase) var phase
    @State private var browser = WKWebView()
    @State private var link = ""
    @State private var show = false
    var body: some Scene {
        WindowGroup {
            VStack {
                Button("Abrir invitación") { show = true }.padding(.top, 6)
                RadioView(browser: browser)
            }
            .alert("Invitación privada", isPresented: $show) {
                TextField("Pegá el enlace", text: $link).textInputAutocapitalization(.never)
                Button("Cancelar", role: .cancel) { link = "" }
                Button("Entrar") {
                    defer { link = "" }
                    if let u = URL(string: link), allowed(u), u.path == "/", let fragment = u.fragment,
                       let dest = URL(string: "https://" + host + "/?entrada=1#" + fragment) {
                        browser.load(URLRequest(url: dest))
                    }
                }
            }
            .onAppear { UIApplication.shared.isIdleTimerDisabled = true }
            .onChange(of: phase) { value in
                UIApplication.shared.isIdleTimerDisabled = value == .active
                if value != .active { browser.evaluateJavaScript("window.orionPause?.()") }
            }
        }
    }
}
