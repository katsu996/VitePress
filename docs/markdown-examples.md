# Markdown 拡張機能の例

このページでは、VitePress が提供する組み込みの Markdown 拡張機能の一部を紹介します。

## シンタックスハイライト

VitePress は [Shiki](https://github.com/shikijs/shiki) をベースにしたシンタックスハイライトを提供し、行のハイライトなどの追加機能も利用できます：

**入力**

````md
```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```
````

**出力**

```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```

## カスタムコンテナ

**入力**

```md
::: info
これは情報ボックスです。
:::

::: tip
これはヒントです。
:::

::: warning
これは警告です。
:::

::: danger
これは危険な警告です。
:::

::: details
これは詳細ブロックです。
:::
```

**出力**

::: info
これは情報ボックスです。
:::

::: tip
これはヒントです。
:::

::: warning
これは警告です。
:::

::: danger
これは危険な警告です。
:::

::: details
これは詳細ブロックです。
:::

## その他

[Markdown 拡張機能の完全なリスト](https://vitepress.dev/guide/markdown)については、ドキュメントを確認してください。
