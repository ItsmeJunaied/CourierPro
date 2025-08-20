
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <title>CourierPro - Modern Courier Service</title>
      </Head>
      <body>
        <div id="root">
          <Main />
          <NextScript />
        </div>
      </body>
    </Html>
  )
}
