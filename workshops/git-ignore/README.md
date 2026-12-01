# Why Git cannot see a generated report

Compare `ignored-parent.txt` and `keep-report.txt`. The first rule set excludes the whole `dist/` directory, so Git never reaches its exception for `dist/report.html`. The second excludes its entries and keeps the selected report.

`git check-ignore --no-index -v -- dist/report.html` identifies the rule and line number. The verification script creates a disposable repository and runs real Git against both rule sets and the second output file.

[Git's pattern rules](https://git-scm.com/docs/gitignore#_pattern_format) · [Rule tracing command](https://git-scm.com/docs/git-check-ignore)
