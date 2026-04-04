import { defineConfig, type UserConfig } from "vite-plus";

// Top-level config supports some normal Vite config options. Vitest uses 'test'. Vite+ adds {staged,pack,lint,fmt}.
// https://viteplus.dev/config/
// https://vite.dev/config/
const config: UserConfig = defineConfig({
  // https://viteplus.dev/guide/commit-hooks
  staged: {
    "*": "vp check --fix",
  },

  // https://vitest.dev/config/
  test: {
    // https://vitest.dev/guide/in-source.html
    includeSource: ["src/**/*.?(c|m)[jt]s?(x)"],

    // https://vitest.dev/guide/test-tags
    // https://github.com/evanwashere/mitata#readme
    tags: [{ name: "bench" }],
    execArgv: ["--allow-natives-syntax", "--expose-gc"], // No tag-specific setting.
  },

  // https://vitest.dev/guide/in-source.html#production-build
  define: {
    "import.meta.vitest": "undefined",
  },

  // https://tsdown.dev/reference/api/Interface.UserConfig
  pack: {
    dts: { tsgo: true },
    exports: true,
  },

  // https://oxc.rs/docs/guide/usage/linter/config.html
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },

  // https://oxc.rs/docs/guide/usage/formatter/config.html
  fmt: {},
});
export { config as default };
