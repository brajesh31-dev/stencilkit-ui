#!/usr/bin/env bash
set -euo pipefail
mode="${1:-}"
package_dir="${2:-}"
repo_root="${3:-}"
test "$mode" = 'build-only'
test -n "$package_dir" && test -n "$repo_root"
package_dir="$(realpath "$package_dir")"
repo_root="$(realpath "$repo_root")"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
tag='media-free-v1.0.0'
source="stencilkit-$tag"
commit="$(git -C "$repo_root" rev-parse HEAD)"
node --input-type=module - "$repo_root" >"$work/expected" <<'NODE'
const root=process.argv[2]
const {parts}=await import('file://'+root+'/tools/package-scope.mjs')
for(const x of ['LICENSE','README.md','index.html',...parts.flatMap(slug=>[slug+'/'+slug+'.js',slug+'/README.md'])])console.log(x)
NODE
python3 - "$package_dir/$source.zip" "$work" "$source" "$work/expected" <<'PY'
from pathlib import Path
import sys, zipfile
archive, dest, prefix, expected=sys.argv[1:]
names=Path(expected).read_text().splitlines()
with zipfile.ZipFile(archive) as z:
    files=[n for n in z.namelist() if not n.endswith('/')]
    assert len(files)==len(set(files))
    assert set(files)=={prefix+'/'+n for n in names}
    for n in names:
        assert '..' not in Path(n).parts
        p=Path(dest)/prefix/n
        p.parent.mkdir(exist_ok=True,parents=True)
        p.write_bytes(z.read(prefix+'/'+n))
PY
cd "$work/$source"
git init -q --initial-branch=main
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git config commit.gpgSign false
while IFS= read -r p; do
 git add -- "$p"
 git commit -q -m "Export reviewed source: $p" -m "Built from StencilKit source $commit."
 [[ "$(git diff-tree --root --no-commit-id -r --name-only HEAD | wc -l)" -eq 1 ]]
done <"$work/expected"
[[ "$(git ls-tree -r --name-only HEAD | wc -l)" -eq "$(wc -l <"$work/expected")" ]]
git tag -a "$tag" -m "StencilKit media-free source from $commit"
git bundle create "$package_dir/stencilkit-media-free-source.bundle" "refs/tags/$tag"
echo "Built a local tag candidate, never pushed: $tag ($(git rev-list --count HEAD) one-file commits)."
