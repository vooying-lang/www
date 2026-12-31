#!/bin/sh
set -eu

REPO="vooying-lang/vyc_preview"
VERSION=""
INSTALL_DIR="${VY_INSTALL_DIR:-$HOME/.local/bin}"

while [ $# -gt 0 ]; do
  case "$1" in
    --version|-v)
      VERSION="${2:-}"
      shift 2
      ;;
    --dir)
      INSTALL_DIR="${2:-}"
      shift 2
      ;;
    -h|--help)
      echo "Usage: install.sh [--version TAG] [--dir DIR]"
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
done

if ! command -v curl >/dev/null 2>&1; then
  echo "error: curl is required" >&2
  exit 1
fi

os="$(uname -s)"
arch="$(uname -m)"
case "$arch" in
  x86_64|amd64) cpu="x86_64" ;;
  arm64|aarch64) cpu="aarch64" ;;
  *) echo "error: unsupported CPU architecture: $arch" >&2; exit 1 ;;
esac

case "$os" in
  Linux) target="${cpu}-unknown-linux-gnu" ;;
  Darwin) target="${cpu}-apple-darwin" ;;
  MINGW*|MSYS*|CYGWIN*) target="${cpu}-pc-windows-msvc" ;;
  *) echo "error: unsupported operating system: $os" >&2; exit 1 ;;
esac

ext=""
case "$os" in
  MINGW*|MSYS*|CYGWIN*) ext=".exe" ;;
esac

if [ -z "$VERSION" ]; then
  VERSION="$(curl -fsSL "https://api.github.com/repos/$REPO/releases" </dev/null | sed -n 's/.*"tag_name": *"\([^"]*\)".*/\1/p' | head -n 1)"
fi
if [ -z "$VERSION" ]; then
  echo "error: could not determine latest release version" >&2
  exit 1
fi

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT INT TERM

fetch_asset() {
  name="$1"
  out="$2"
  curl -fL "https://github.com/$REPO/releases/download/${VERSION}/${name}" -o "$out" </dev/null
}

echo "Installing vyc $VERSION ($target)..."
fetch_asset "vyc-${target}${ext}" "$tmp_dir/vyc$ext"

mkdir -p "$INSTALL_DIR"
install -m 755 "$tmp_dir/vyc$ext" "$INSTALL_DIR/vyc$ext" 2>/dev/null || {
  cp "$tmp_dir/vyc$ext" "$INSTALL_DIR/vyc$ext"
  chmod 755 "$INSTALL_DIR/vyc$ext"
}

if fetch_asset "vy-${target}${ext}" "$tmp_dir/vy$ext" 2>/dev/null; then
  install -m 755 "$tmp_dir/vy$ext" "$INSTALL_DIR/vy$ext" 2>/dev/null || {
    cp "$tmp_dir/vy$ext" "$INSTALL_DIR/vy$ext"
    chmod 755 "$INSTALL_DIR/vy$ext"
  }
fi

echo "Installed to $INSTALL_DIR/vyc$ext"
case ":$PATH:" in
  *":$INSTALL_DIR:"*) ;;
  *) echo "Note: add $INSTALL_DIR to your PATH, e.g. export PATH=\"$INSTALL_DIR:\$PATH\"" ;;
esac

"$INSTALL_DIR/vyc$ext" --version || true
