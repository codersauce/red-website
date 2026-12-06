# Side-by-side range diff: compare main with a feature branch, switch between
# paired and unified rows, open a read-only preview of one side, and return.
Hide
Type "cd /tmp/demo/throttle && git switch -qc feature && sed -i '' -e 's#self.tokens = self.tokens + earned;#self.tokens = (self.tokens + earned).min(self.capacity);#' -e 's#(missing / self.rate) as u64#missing.div_ceil(self.rate) as u64#' src/bucket.rs && git commit -qam 'Cap refills at capacity and round waits up' && git switch -q main && clear && red -c lsp.enabled=false src/lib.rs"
Enter
Wait+Screen@30s /NORMAL/
Sleep 3s
Show
Sleep 1.2s
Type ":GitDiff main..feature"
Sleep 600ms
Enter
Sleep 2.2s
Ctrl+W
Type "o"
Sleep 1.8s
Screenshot "a-gitdiff.png"
Type "v"
Sleep 2.2s
Type "v"
Sleep 1.6s
Type "jjj"
Sleep 600ms
Type "l"
Sleep 900ms
Type "p"
Sleep 2.6s
Type ":q"
Sleep 400ms
Enter
Sleep 2.4s
