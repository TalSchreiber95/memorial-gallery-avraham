// RTL.context.tsx
import rtlPlugin from "stylis-plugin-rtl";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";

// Create RTL cache
const cacheRtl = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

const RTL = (props: any) => (
  <CacheProvider value={cacheRtl}>{props.children}</CacheProvider>
);

export default RTL;
