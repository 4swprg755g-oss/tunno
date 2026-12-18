from pathlib import Path
views = Path('appsrc/ThreeOneOSFive/views')
def sub(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)

for name, key, title in [('CleanerView','cleaner','quét tệp'), ('AppDataBrowserView','browser','quét ứng dụng')]:
    path = views / (name + '.swift')
    s = path.read_text()
    anchor = '.navigationTitle(language.text("' + key + '.title"))'
    sub(anchor, anchor + '\n            .safeAreaInset(edge: .top) { fileScanClock.row("' + title + '") }')
    if key == 'cleaner':
        anchor = '@State private var scanID = UUID()'
        sub(anchor, anchor+'\n    @State private var fileScanClock = FileOperationClock()')
        sub('scanID = requestID','scanID = requestID\n        fileScanClock.begin()')
        sub('                isScanning = false\n                log(', '                fileScanClock.finish()\n                isScanning = false\n                log(')
        sub('func publish(force: Bool = false) {','''var publishedCount = -1
            var lastUpdate = -Double.infinity
            func publish(force: Bool = false) {''')
        a = s.index('                guard force || processedCount')
        b = s.index('                let count = processedCount',a)
        s = s[:a]+'''                let now = ProcessInfo.processInfo.systemUptime
                guard force || (processedCount != publishedCount && now - lastUpdate >= 0.20) else { return }
                publishedCount = processedCount
                lastUpdate = now
                // filteredRecords applies the active display sort exactly once.
                let snapshot = discoveredRecords
'''+s[b:]
        sub('func scanNewApps(_ applications: [InstalledApp]) {','''func scanNewApps(_ candidates: [InstalledApp]) {
                let applications = candidates.filter { !scannedBundleIDs.contains($0.bundleID) }
                guard !applications.isEmpty else { return }''')
    else:
        anchor = '@State private var isResolving = false'
        sub(anchor,anchor+'\n    @State private var fileScanClock = FileOperationClock()')
        sub('isResolving = true','fileScanClock.begin()\n        isResolving = true')
        sub('                isResolving = false','                fileScanClock.finish()\n                isResolving = false')
    path.write_text(s)

path = views / 'PatchProjectsView.swift'
s = path.read_text()
anchor = '@State private var isWorking = false'
sub(anchor,anchor+'\n    @State private var restoreClock = FileOperationClock()')
anchor = '.navigationTitle(item?.project?.name ?? language.text("patch.title"))'
sub(anchor,anchor+'\n        .safeAreaInset(edge: .top) { restoreClock.row("khôi phục tệp") }')
a = s.index('    private func prepareRestore()')
b = s.index('\n    private func ',s.index('    private func restore(allowChangedTargets:'))
part = s[a:b]
assert part.count('isWorking = true') == 2 and part.count('isWorking = false') == 7
part = part.replace('isWorking = true','restoreClock.begin()\n        isWorking = true').replace('isWorking = false','restoreClock.finish()\n                    isWorking = false')
path.write_text(s[:a]+part+s[b:])
