---
outline: deep
---

# ランタイム API の例

このページでは、VitePress が提供するランタイム API の一部の使用例を示します。

メインの `useData()` API は、現在のページのサイト、テーマ、ページデータにアクセスするために使用できます。`.md` ファイルと `.vue` ファイルの両方で動作します：

```md
<script setup>
import { useData } from 'vitepress'

const { theme, page, frontmatter } = useData()
</script>

## 結果

### テーマデータ
<pre>{{ theme }}</pre>

### ページデータ
<pre>{{ page }}</pre>

### ページフロントマター
<pre>{{ frontmatter }}</pre>
```

<script setup>
import { useData } from 'vitepress'

const { site, theme, page, frontmatter } = useData()
</script>

## 結果

### テーマデータ
<pre>{{ theme }}</pre>

### ページデータ
<pre>{{ page }}</pre>

### ページフロントマター
<pre>{{ frontmatter }}</pre>

## その他

[ランタイム API の完全なリスト](https://vitepress.dev/reference/runtime-api#usedata)については、ドキュメントを確認してください。
