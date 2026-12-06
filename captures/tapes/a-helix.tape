# Helix editing: select first, then act. Search, line selection, select inside a
# function, split into matches, change them together, undo.
Hide
Type "cd /tmp/demo/throttle && clear && red -c lsp.enabled=false -c editing_model=helix src/bucket.rs"
Enter
Wait+Screen@30s /NOR/
Sleep 3s
Show
Sleep 1.2s
Type "/let earned"
Sleep 400ms
Enter
Sleep 1.4s
Type "x"
Sleep 900ms
Type "x"
Sleep 1.4s
Type "mif"
Sleep 1.6s
Type "s"
Sleep 300ms
Type "self\.tokens"
Sleep 900ms
Enter
Sleep 1.6s
Type "c"
Sleep 300ms
Type "self.available"
Sleep 600ms
Escape
Sleep 1.6s
Screenshot "a-helix.png"
Sleep 1s
Type "u"
Sleep 2s
