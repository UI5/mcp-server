# Changelog

## [0.3.4](https://github.com/UI5/mcp-server/compare/v0.3.3...v0.3.4) (2026-12-09)


### Bug Fixes

* **create_ui5_app:** Reject redirects for OData metadata requests ([566d1d3](https://github.com/UI5/mcp-server/commit/566d1d38a5994182a40ed6d37ce0d7bcdc82447f))

## [0.3.3](https://github.com/UI5/mcp-server/compare/v0.3.2...v0.3.3) (2026-11-10)


### Dependencies

* Bump @ui5/linter from 1.23.7 to 1.23.8 in the npm group ([#480](https://github.com/UI5/mcp-server/issues/480)) ([bfd37e1](https://github.com/UI5/mcp-server/commit/bfd37e1c1d9e900db75b17937883809b3e55ceed))
* Bump ejs from 6.0.1 to 7.0.1 ([9f99fb4](https://github.com/UI5/mcp-server/commit/9f99fb4bc5b503c7ad5a2ba3498b38d440db421e))
* Bump proxy-addr from 2.0.7 to 2.0.8 ([#464](https://github.com/UI5/mcp-server/issues/464)) ([e864854](https://github.com/UI5/mcp-server/commit/e8648545f89b2531815ad63a186e609fac1ae1ee))
* Bump shell-quote from 1.10.0 to 1.12.0 ([0e0ab9f](https://github.com/UI5/mcp-server/commit/0e0ab9f103a6f6445fcc3fc1797e3d7a1d107fb6))
* Bump the npm group across 1 directory with 2 updates ([b2d0a9e](https://github.com/UI5/mcp-server/commit/b2d0a9e0f607b9a31bdba7dea68cc348e30a2fbd))
* Bump the npm group with 2 updates ([#467](https://github.com/UI5/mcp-server/issues/467)) ([025bcf4](https://github.com/UI5/mcp-server/commit/025bcf42ac4653fae8604382924c986803ed65bb))
* **lockfile:** In-range update of npm dependencies ([1839ef7](https://github.com/UI5/mcp-server/commit/1839ef7032ab699947dda731663a3adca6e8af08))

## [0.3.2](https://github.com/UI5/mcp-server/compare/v0.3.1...v0.3.2) (2026-10-05)


### Bug Fixes

* Prevent meta-schema collision when external schema uses https:// draft URI ([#463](https://github.com/UI5/mcp-server/issues/463)) ([fc5acb0](https://github.com/UI5/mcp-server/commit/fc5acb0ea2109aaeaf178294d473109a6c3373e0)), closes [#447](https://github.com/UI5/mcp-server/issues/447)


### Dependencies

* Bump fast-uri from 3.1.7 to 3.1.8 ([#460](https://github.com/UI5/mcp-server/issues/460)) ([e033fce](https://github.com/UI5/mcp-server/commit/e033fce51d995ef8171fb00ab9b815ffe96dd9ce))
* Bump ip-address from 10.5.0 to 10.7.2 ([#455](https://github.com/UI5/mcp-server/issues/455)) ([f63d18d](https://github.com/UI5/mcp-server/commit/f63d18d952b5835a5819bd9946cccb7c9411b732))
* Bump the npm group with 2 updates ([#456](https://github.com/UI5/mcp-server/issues/456)) ([12be441](https://github.com/UI5/mcp-server/commit/12be441497a28204205d670a781af0955b60cdb1))

## [0.3.1](https://github.com/UI5/mcp-server/compare/v0.3.0...v0.3.1) (2026-09-24)


### Dependencies

* Bump zod from 4.6.2 to 4.6.5 in the npm group ([#449](https://github.com/UI5/mcp-server/issues/449)) ([5f8ca09](https://github.com/UI5/mcp-server/commit/5f8ca09661f8e167fb8afc5d2cb03917d074b016))


### Reverts

* Migrate shrinkwrap to bundleDependencies ([#453](https://github.com/UI5/mcp-server/issues/453)) ([effeba3](https://github.com/UI5/mcp-server/commit/effeba383e4da1a18a52de87f22985416d18290c))

## [0.3.0](https://github.com/UI5/mcp-server/compare/v0.2.20...v0.3.0) (2026-09-22)


### ⚠ BREAKING CHANGES

* The roots-based path restriction is removed. Tools no longer limit file access to client-provided roots and now accept any absolute path.

### Features

* Remove deprecated MCP roots feature ([b9413c4](https://github.com/UI5/mcp-server/commit/b9413c483f70609708fc8d4cd5246d2e38bdaf9d))


### Dependencies

* Bump zod from 4.5.4 to 4.6.2 in the npm group ([#443](https://github.com/UI5/mcp-server/issues/443)) ([28087e4](https://github.com/UI5/mcp-server/commit/28087e40f57343ff8e59ca152de1b291c3a59ebb))

## [0.2.20](https://github.com/UI5/mcp-server/compare/v0.2.19...v0.2.20) (2026-09-10)


### Dependencies

* Bump qs and fast-uri ([ca94d41](https://github.com/UI5/mcp-server/commit/ca94d4166411a61a5488c5750f0d72e1b902fbee))

## [0.2.19](https://github.com/UI5/mcp-server/compare/v0.2.18...v0.2.19) (2026-09-09)


### Dependencies

* Bump globby from 16.2.2 to 16.2.3 ([bca1280](https://github.com/UI5/mcp-server/commit/bca12801e362723aba2a987fcfc2b3ee6727f662))
* Bump hono from 4.13.1 to 4.13.7 ([b30c46d](https://github.com/UI5/mcp-server/commit/b30c46d1f742a1c0f5dbeb964fbad5a9194c12e1))
* Bump js-yaml ([3ceeddd](https://github.com/UI5/mcp-server/commit/3ceeddd318f408d8e550485a375881e4c5fd2f52))
* Bump the npm group with 2 updates ([27e0255](https://github.com/UI5/mcp-server/commit/27e0255c4c4770f01e32ba59b26fcd0c66c25a47))
* Bump the npm group with 2 updates ([00bb006](https://github.com/UI5/mcp-server/commit/00bb006210c90532b7567dbce0c1be2a864a1c22))
* Bump the npm group with 2 updates ([0cb06eb](https://github.com/UI5/mcp-server/commit/0cb06ebb1116e1cd92cecb2e302d15b34c84b143))

## [0.2.18](https://github.com/UI5/mcp-server/compare/v0.2.17...v0.2.18) (2026-08-13)


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.29.0 to 1.30.0 ([a8337c3](https://github.com/UI5/mcp-server/commit/a8337c318da79052df0385622be4d2e6be5038f6))
* Run 'npm audit fix' ([8d03f40](https://github.com/UI5/mcp-server/commit/8d03f4069286d26e27cdeb8b3abb7b3979ef75ef))

## [0.2.17](https://github.com/UI5/mcp-server/compare/v0.2.16...v0.2.17) (2026-07-27)


### Dependencies

* Bump @ui5/linter from 1.23.2 to 1.23.3 ([47fb176](https://github.com/UI5/mcp-server/commit/47fb17640522e015c1cdd2256df15ab0df27d60f))
* Run 'npm audit fix' ([c8d9f30](https://github.com/UI5/mcp-server/commit/c8d9f30253b16f28013bca112ca36d36e1f868e8))

## [0.2.16](https://github.com/UI5/mcp-server/compare/v0.2.15...v0.2.16) (2026-07-24)


### Dependencies

* Bump @hono/node-server to 1.19.15 ([ca87a51](https://github.com/UI5/mcp-server/commit/ca87a513ccfb1a34291c98e2119332b5f75fe6cf))

## [0.2.15](https://github.com/UI5/mcp-server/compare/v0.2.14...v0.2.15) (2026-07-21)


### Bug Fixes

* Update properly shrinkwrap ([f6c125a](https://github.com/UI5/mcp-server/commit/f6c125a0d258ec50ea254f18d0b4cd7d1504791e))


### Dependencies

* Bump fast-xml-parser from 5.9.3 to 5.10.0 ([c2d1866](https://github.com/UI5/mcp-server/commit/c2d1866c04c271929c0fc0bad4c2bc2a49539491))
* Bump globby from 16.2.0 to 16.2.1 ([6a6143e](https://github.com/UI5/mcp-server/commit/6a6143e74c83e9b7e3b3f74e081bc78b15e695a3))

## [0.2.14](https://github.com/UI5/mcp-server/compare/v0.2.13...v0.2.14) (2026-06-23)


### Dependencies

* Bump @ui5/linter from 1.23.0 to 1.23.1 ([41bcadb](https://github.com/UI5/mcp-server/commit/41bcadb40aa19735c9797cedb08d260bfe9485dc))
* Update dependencies ([05f304e](https://github.com/UI5/mcp-server/commit/05f304e216c98ed932eafddbdac9b43611b75822))

## [0.2.13](https://github.com/UI5/mcp-server/compare/v0.2.12...v0.2.13) (2026-06-23)


### Dependencies

* Bump @ui5/linter from 1.21.1 to 1.23.0 ([9e188eb](https://github.com/UI5/mcp-server/commit/9e188ebb3d72235085d091395fede2e558d7576c))
* Bump @ui5/project from 4.0.16 to 4.0.17 ([8c50f1a](https://github.com/UI5/mcp-server/commit/8c50f1a0de55ad98885028ee0df1eca7e5724491))
* Bump ejs from 5.0.2 to 6.0.1 ([35924f7](https://github.com/UI5/mcp-server/commit/35924f7e72e15717dbc22563629760a6f22199a0))
* Bump fast-xml-parser from 5.8.0 to 5.9.3 ([cce3b69](https://github.com/UI5/mcp-server/commit/cce3b69f8402fcec0d213ba2c447d3d07c0749d6))
* Bump make-fetch-happen from 15.0.5 to 15.0.6 ([246a3bf](https://github.com/UI5/mcp-server/commit/246a3bf81cae42672b73ac46377196dc9edbc49d))
* Bump semver from 7.8.4 to 7.8.5 ([a3ca70e](https://github.com/UI5/mcp-server/commit/a3ca70e35603fb70a30956f83580d1befba04521))

## [0.2.12](https://github.com/UI5/mcp-server/compare/v0.2.11...v0.2.12) (2026-06-02)


### Dependencies

* Bump ejs from 5.0.1 to 5.0.2 ([c5154ab](https://github.com/UI5/mcp-server/commit/c5154abd5a830fb1a24a3001eb1c045e463b05e3))
* Bump fast-xml-parser from 5.5.11 to 5.5.12 ([d21583c](https://github.com/UI5/mcp-server/commit/d21583c8f46c54f85ad4b295cb24576c068ec18b))
* Bump fast-xml-parser from 5.5.12 to 5.6.0 ([26ead20](https://github.com/UI5/mcp-server/commit/26ead20161b9263412183deeedda324ac03d11bc))
* Bump fast-xml-parser from 5.6.0 to 5.7.1 ([665b40c](https://github.com/UI5/mcp-server/commit/665b40ced9bdf72cb6648e519541a82ee8d138c2))
* Update UI5 CLI dependencies ([bd26773](https://github.com/UI5/mcp-server/commit/bd2677309db459ce2e91ed6b202e39ef77242c83))
* Update UI5 CLI dependencies / fast-xml-parser ([1df3528](https://github.com/UI5/mcp-server/commit/1df3528af9fe1821bb764c7efc64ecfd9ea111bc))

## [0.2.11](https://github.com/UI5/mcp-server/compare/v0.2.10...v0.2.11) (2026-04-13)


### Features

* Add UI5_MCP_SERVER_CDN_URL env var to override CDN base URL ([5fe2266](https://github.com/UI5/mcp-server/commit/5fe2266f9791a8eabb2dbc9033615d4268eba669))


### Bug Fixes

* **package.json:** Skip prepare script if installing from tarball ([f426f89](https://github.com/UI5/mcp-server/commit/f426f897ecc2152fd46a8de2eea3e673ff250e9c))


### Dependencies

* Bump ejs from 4.0.1 to 5.0.1 ([e14ab23](https://github.com/UI5/mcp-server/commit/e14ab23490c5f0187ed9ecf86a4b25ccf39ab6b7))
* Bump fast-xml-parser from 5.5.9 to 5.5.11 ([38e2670](https://github.com/UI5/mcp-server/commit/38e26707d53eb9710aa4875f8175efdb83630c1c))

## [0.2.10](https://github.com/UI5/mcp-server/compare/v0.2.9...v0.2.10) (2026-04-02)


### Features

* Reduce whitespace in tool responses by not formatting JSON ([#284](https://github.com/UI5/mcp-server/issues/284)) ([d436789](https://github.com/UI5/mcp-server/commit/d436789d35fa5deada38af6573ae1269b8ff0a5c))


### Dependencies

* **lockfile:** In-range update of npm dependencies ([44c972c](https://github.com/UI5/mcp-server/commit/44c972c3ba1e9b5f45c90baf1dc751e01838155d))
* **lockfile:** In-range update of npm dependencies ([#291](https://github.com/UI5/mcp-server/issues/291)) ([e50018b](https://github.com/UI5/mcp-server/commit/e50018b21638bface8afe881224a5b1bde67650a))
* **lockfile:** In-range update of npm dependencies ([#292](https://github.com/UI5/mcp-server/issues/292)) ([299a087](https://github.com/UI5/mcp-server/commit/299a087cd01884d91a40ada991cb0255b4967e50))

## [0.2.9](https://github.com/UI5/mcp-server/compare/v0.2.8...v0.2.9) (2026-03-17)


### Bug Fixes

* **run_manifest_validation:** Declare earlier manifest schema versions as now supported ([#250](https://github.com/UI5/mcp-server/issues/250)) ([dfe5c91](https://github.com/UI5/mcp-server/commit/dfe5c915e9c3fc1dce53817865fcdd5aca5651a6))


### Dependencies

* **lockfile:** In-range update of npm dependencies ([06b445e](https://github.com/UI5/mcp-server/commit/06b445e7a8ebc47799b690fdd050ff3903d61603))

## [0.2.8](https://github.com/UI5/mcp-server/compare/v0.2.7...v0.2.8) (2026-03-06)


### Bug Fixes

* Remove invalid defaults for NO_STRUCTURED_CONTENT and NO_RESOURCES ([d7d4f5d](https://github.com/UI5/mcp-server/commit/d7d4f5d18383a7feed03ccbd3731fc1afac554a4))
* Remove invalid UI5_DATA_DIR default from server.json ([150b551](https://github.com/UI5/mcp-server/commit/150b551f2644212ed79f6f91e5de2dabe3cf764c))


### Dependencies

* Bump fast-xml-parser from 5.4.1 to 5.4.2 ([c02222a](https://github.com/UI5/mcp-server/commit/c02222a3275d5c9cb86a88666052b404a68235f8))
* Update dependencies ([#277](https://github.com/UI5/mcp-server/issues/277)) ([ee34d14](https://github.com/UI5/mcp-server/commit/ee34d146c88dfe1ff5033a7d82e4efdd160721bc))

## [0.2.7](https://github.com/UI5/mcp-server/compare/v0.2.6...v0.2.7) (2026-02-27)


### Features

* **Integration Cards:** Improve generation of Configuration Editor ([#230](https://github.com/UI5/mcp-server/issues/230)) ([5f67820](https://github.com/UI5/mcp-server/commit/5f678208e3c03f35eaee57c1c6cccfe6ce26c22d))


### Bug Fixes

* Add UI5 icon ([c6c7980](https://github.com/UI5/mcp-server/commit/c6c7980b04e2fa7590a50163c484a8e0dcd0d264))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.26.0 to 1.27.0 ([8388270](https://github.com/UI5/mcp-server/commit/8388270369041f6f4b14d3e9f181eed931f3e60e))
* Bump @modelcontextprotocol/sdk from 1.27.0 to 1.27.1 ([cc1fc8a](https://github.com/UI5/mcp-server/commit/cc1fc8a6343945c1a939c5412eec8b2662390882))
* Bump @ui5/project from 4.0.10 to 4.0.11 ([32ae81d](https://github.com/UI5/mcp-server/commit/32ae81d94d0f66fabdebf67155d08a606e0c8f80))
* Bump fast-xml-parser from 5.3.6 to 5.3.7 ([4ac6a44](https://github.com/UI5/mcp-server/commit/4ac6a440709fc699d5cc6bc8b3709caf41390796))
* Bump fast-xml-parser from 5.3.7 to 5.4.1 ([c8d1bd3](https://github.com/UI5/mcp-server/commit/c8d1bd38fbef03c11e3bc60aa9174aa7bb7faa19))
* Bump globby from 16.1.0 to 16.1.1 ([e6eb79e](https://github.com/UI5/mcp-server/commit/e6eb79e0efd9898e58f11aa086cd1cdd85fd80fb))
* Bump make-fetch-happen from 15.0.3 to 15.0.4 ([962b6f7](https://github.com/UI5/mcp-server/commit/962b6f7972520c66e5bc8e43c3edff12838c8f1d))

## [0.2.6](https://github.com/UI5/mcp-server/compare/v0.2.5...v0.2.6) (2026-02-17)


### Features

* Add UI5_MCP_SERVER_ALLOWED_DOMAINS configuration option ([#235](https://github.com/UI5/mcp-server/issues/235)) ([b551473](https://github.com/UI5/mcp-server/commit/b5514733e066cb033384c573f1958d0d2f2f2da0))
* **ui5_create_app:** Add sourceTemplate section to manifest.json ([#231](https://github.com/UI5/mcp-server/issues/231)) ([9a22531](https://github.com/UI5/mcp-server/commit/9a2253121d6a9d7bc806309f0dcf5d5e317cfe0a))


### Dependencies

* Bump @ui5/project from 4.0.9 to 4.0.10 ([35336f3](https://github.com/UI5/mcp-server/commit/35336f3525e3902db6a08bc860e9528480158e48))
* Bump fast-xml-parser from 5.3.5 to 5.3.6 ([60567db](https://github.com/UI5/mcp-server/commit/60567db072a3e26fd109f443e10a83d2f98f43a2))

## [0.2.5](https://github.com/UI5/mcp-server/compare/v0.2.4...v0.2.5) (2026-02-09)


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.25.3 to 1.26.0 ([7d3a5f3](https://github.com/UI5/mcp-server/commit/7d3a5f3b16e5861284dd6b23e8a98fb9633de46f))
* Bump @ui5/linter from 1.20.8 to 1.20.9 ([d20989d](https://github.com/UI5/mcp-server/commit/d20989dd15a10c033c1fbe0e5e43740650b0ee95))
* Bump @ui5/linter from 1.20.9 to 1.20.10 ([6a6538c](https://github.com/UI5/mcp-server/commit/6a6538c886431e5904216bbe7e0b839a16485c8c))
* Bump ejs from 3.1.10 to 4.0.1 ([4731854](https://github.com/UI5/mcp-server/commit/47318546b35075d00c4b42a967aa1f30a9b23385))
* Bump fast-xml-parser from 5.3.3 to 5.3.4 ([949fb9b](https://github.com/UI5/mcp-server/commit/949fb9b0c73b5df3854f31507b6a450765c5a6c0))
* Bump semver from 7.7.3 to 7.7.4 ([ac4ed6c](https://github.com/UI5/mcp-server/commit/ac4ed6c0c8c56e3f6e841729eb530d13d5088aff))
* Bump tar from 7.5.6 to 7.5.7 ([298740b](https://github.com/UI5/mcp-server/commit/298740b41703d1c2b6d3b80f3d5304e8b0ecb8af))
* Bump zod from 4.3.5 to 4.3.6 ([ef1d703](https://github.com/UI5/mcp-server/commit/ef1d703f95d991a1e283c9668507529c4b84a106))

## [0.2.4](https://github.com/UI5/mcp-server/compare/v0.2.3...v0.2.4) (2026-01-23)


### Bug Fixes

* **run_manifest_validation:** Declare manifest schema version 1.68.0 as unsupported ([c477fd9](https://github.com/UI5/mcp-server/commit/c477fd9f197f8093938018b1e8d0ea1f41a00d2c))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.25.2 to 1.25.3 ([ddf6c05](https://github.com/UI5/mcp-server/commit/ddf6c053d6c760176fec9df37170e2722dcbb1f3))
* Bump tar from 6.2.1 to 7.5.6 ([87ef280](https://github.com/UI5/mcp-server/commit/87ef280c0c500e3effce2ab72f573b4207a3b1fa))

## [0.2.3](https://github.com/UI5/mcp-server/compare/v0.2.2...v0.2.3) (2026-01-19)


### Bug Fixes

* **ui5_create_app:** Add test/preview.html with frame-options="allow" ([4826acd](https://github.com/UI5/mcp-server/commit/4826acd1a33786ad6db3005628bf1c937b131189))


### Dependencies

* Bump hono from 4.11.1 to 4.11.4 ([4e9032e](https://github.com/UI5/mcp-server/commit/4e9032e71afcb15d646bcd848de1f580f2837774))

## [0.2.2](https://github.com/UI5/mcp-server/compare/v0.2.1...v0.2.2) (2026-01-09)


### Bug Fixes

* Fix typo in TS conversion guidelines and enhance them ([#182](https://github.com/UI5/mcp-server/issues/182)) ([5bc8d49](https://github.com/UI5/mcp-server/commit/5bc8d4928c392a9364085c532f5694bdee251391))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.25.1 to 1.25.2 ([c609171](https://github.com/UI5/mcp-server/commit/c609171b20078659b9a1c93b95840810d08e283c))
* Bump zod from 4.3.4 to 4.3.5 ([645f9af](https://github.com/UI5/mcp-server/commit/645f9af22cb32eca2e40e7932027159d87948b38))

## [0.2.1](https://github.com/UI5/mcp-server/compare/v0.2.0...v0.2.1) (2026-01-02)


### Features

* Add manifest validation tool ([#93](https://github.com/UI5/mcp-server/issues/93)) ([01fc0b4](https://github.com/UI5/mcp-server/commit/01fc0b4dcad81accf991b190eba99cdefdabc149))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.24.3 to 1.25.0 ([10250cf](https://github.com/UI5/mcp-server/commit/10250cf2c43e1e93cc3f1afeec6c3a7de7873cb7))
* Bump @modelcontextprotocol/sdk from 1.25.0 to 1.25.1 ([d7f8fea](https://github.com/UI5/mcp-server/commit/d7f8fea9c3ede27d2379222c3b5cea87766d2aaf))
* Bump @ui5/linter from 1.20.5 to 1.20.6 ([24de07d](https://github.com/UI5/mcp-server/commit/24de07d4eb4d27669fcc74213dd667269b2a3ab3))
* Bump @ui5/linter from 1.20.6 to 1.20.7 ([ed52e26](https://github.com/UI5/mcp-server/commit/ed52e2636c2d69e0900e3c5e6041d5b5978759e9))
* Bump fast-xml-parser from 5.3.2 to 5.3.3 ([709b96b](https://github.com/UI5/mcp-server/commit/709b96bee4a2f6b8bc70c9fd7967f6720d44dea6))
* Bump globby from 16.0.0 to 16.1.0 ([af274e0](https://github.com/UI5/mcp-server/commit/af274e05c4d6c1ac47950e3abb4b445f835db404))
* Bump qs from 6.14.0 to 6.14.1 ([cb2871f](https://github.com/UI5/mcp-server/commit/cb2871f985d4086a825cefdf80f596656b5bb43d))
* Bump zod from 4.1.13 to 4.2.0 ([5888a2b](https://github.com/UI5/mcp-server/commit/5888a2b57efa38da01adea45c51615d8c7114da5))
* Bump zod from 4.2.0 to 4.2.1 ([d2e746a](https://github.com/UI5/mcp-server/commit/d2e746a1f60c58fe2e74ee08832bc7f578a2980d))
* Bump zod from 4.2.1 to 4.3.2 ([d34c2ef](https://github.com/UI5/mcp-server/commit/d34c2efa743064f99041eda5943efb9444516e66))
* Bump zod from 4.3.2 to 4.3.4 ([2e61f66](https://github.com/UI5/mcp-server/commit/2e61f666a2b86369678c984e8a5524ad919aecb4))

## [0.2.0](https://github.com/UI5/mcp-server/compare/v0.1.6...v0.2.0) (2025-12-12)


### ⚠ BREAKING CHANGES

* Update node engines version range: ^20.17.0 || >=22.9.0 ([#156](https://github.com/UI5/mcp-server/issues/156))

### Features

* Add tool with JavaScript to TypeScript conversion guidelines ([#137](https://github.com/UI5/mcp-server/issues/137)) ([52d7169](https://github.com/UI5/mcp-server/commit/52d7169b6d4dccaddf52ff32ea5f8056a221be06))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.24.2 to 1.24.3 ([ae346e4](https://github.com/UI5/mcp-server/commit/ae346e4910da4bfc1692ac09efb09ad2dd95b802))
* Bump make-fetch-happen from 14.0.3 to 15.0.3 ([#116](https://github.com/UI5/mcp-server/issues/116)) ([a9aa08a](https://github.com/UI5/mcp-server/commit/a9aa08aac55d2af7c03a02e632b6dfab29738b09))
* Update node engines version range: ^20.17.0 || &gt;=22.9.0 ([#156](https://github.com/UI5/mcp-server/issues/156)) ([6a84d44](https://github.com/UI5/mcp-server/commit/6a84d443963525e5f0cc24292a50aa90c843c87c))

## [0.1.6](https://github.com/UI5/mcp-server/compare/v0.1.5...v0.1.6) (2025-12-03)


### Bug Fixes

* Add dot prefix to event handlers in application templates ([#142](https://github.com/UI5/mcp-server/issues/142)) ([d554850](https://github.com/UI5/mcp-server/commit/d55485099f4c55e864cae3bb2038df299113bc30))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.20.2 to 1.24.2 ([3e44813](https://github.com/UI5/mcp-server/commit/3e448132c9fb102fcda456c4af7f5956adb433b6))
* Bump @ui5/project from 4.0.8 to 4.0.9 ([bca8f7a](https://github.com/UI5/mcp-server/commit/bca8f7ab80825eae39859f70f346150ca9f5d9b4))
* Bump body-parser from 2.2.0 to 2.2.1 ([f0f43cb](https://github.com/UI5/mcp-server/commit/f0f43cb78b51c0b53ed6cbc0d025437f64c47696))
* Bump execa from 9.6.0 to 9.6.1 ([f6fc3c8](https://github.com/UI5/mcp-server/commit/f6fc3c85b36993cb45d3547ef3e66a3e2dfb548f))
* Bump zod from 3.25.76 to 4.1.13 ([7db5273](https://github.com/UI5/mcp-server/commit/7db5273e3afd60ac26aa3458b7eeb59f955be3f2))

## [0.1.5](https://github.com/UI5/mcp-server/compare/v0.1.4...v0.1.5) (2025-11-26)


### Features

* Add format options to llm guidelines ([#108](https://github.com/UI5/mcp-server/issues/108)) ([f943588](https://github.com/UI5/mcp-server/commit/f94358822174b9265aa041dc4000fffae24d6655))

## [0.1.4](https://github.com/UI5/mcp-server/compare/v0.1.3...v0.1.4) (2025-11-18)


### Features

* Add rule for creating a Form ([c4146e1](https://github.com/UI5/mcp-server/commit/c4146e1e1f422933dd2cba6551f0292c5fbc7b06))
* Add tool for creating Integration Cards ([#84](https://github.com/UI5/mcp-server/issues/84)) ([a456ef2](https://github.com/UI5/mcp-server/commit/a456ef235bc10d86814798e4acf2c1db3c9ebbdc))
* Add UI Integration Cards guidelines tool ([#69](https://github.com/UI5/mcp-server/issues/69)) ([731dbdd](https://github.com/UI5/mcp-server/commit/731dbdd9950977b5f52bc3d4acf569f452141335))
* **docs:** Add documentation resources for Test Starter ([3a9dd3b](https://github.com/UI5/mcp-server/commit/3a9dd3baab1fde98d9d30407b8098d750d3f782c))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.20.0 to 1.20.1 ([58eeb24](https://github.com/UI5/mcp-server/commit/58eeb247824adc18376c465f89ac5f1d3032b29a))
* Bump @modelcontextprotocol/sdk from 1.20.1 to 1.20.2 ([4359a2a](https://github.com/UI5/mcp-server/commit/4359a2a979631e59132c1b7c20ea8593ea2b4126))
* Bump @ui5/linter from 1.20.2 to 1.20.3 ([44439bc](https://github.com/UI5/mcp-server/commit/44439bc771658f5ad0909e4f04f18a2424c53522))
* Bump @ui5/linter from 1.20.3 to 1.20.5 ([3501b17](https://github.com/UI5/mcp-server/commit/3501b175384dd2758e12d24384c86f8483260bc0))
* Bump @ui5/project from 4.0.6 to 4.0.7 ([f636716](https://github.com/UI5/mcp-server/commit/f63671617f81b1d4e41acc57e21c6c4da89a21f6))
* Bump @ui5/project from 4.0.7 to 4.0.8 ([4748204](https://github.com/UI5/mcp-server/commit/4748204e1d3524b634965062ef77b5d5f7665e31))
* Bump fast-xml-parser from 5.3.0 to 5.3.1 ([f5035db](https://github.com/UI5/mcp-server/commit/f5035db83d6838c76d57cdb32ce62089b8184b89))
* Bump fast-xml-parser from 5.3.1 to 5.3.2 ([cad8306](https://github.com/UI5/mcp-server/commit/cad8306c1ba14ebe1dbf92932693bf58949a4ece))
* Bump glob to 10.5.0 / 11.1.1 ([2a36fe0](https://github.com/UI5/mcp-server/commit/2a36fe043e2b7f2cdcdf7d8d0903e1199e35951e))
* Bump globby from 14.1.0 to 16.0.0 ([c696424](https://github.com/UI5/mcp-server/commit/c696424c8f4d870117c12c02ae90271a3a28b569))
* Bump js-yaml to 4.1.1 ([5e37c51](https://github.com/UI5/mcp-server/commit/5e37c513325a8a1d10bb56a555feaf17be8f70d5))

## [0.1.3](https://github.com/UI5/mcp-server/compare/v0.1.2...v0.1.3) (2025-10-16)


### Features

* **templates:** Use manifest.json v2 ([#75](https://github.com/UI5/mcp-server/issues/75)) ([8b201ec](https://github.com/UI5/mcp-server/commit/8b201eccab8a0f4d93cda4c3c5eba8f641eb7b10))
* **ui5_create_app:** Always set "earlyRequests": true in UI5 &gt;=1.141 ([#52](https://github.com/UI5/mcp-server/issues/52)) ([8b010ee](https://github.com/UI5/mcp-server/commit/8b010ee5dd3c76274c7699197bf91f8d125af8d5))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.18.1 to 1.18.2 ([d0dd2de](https://github.com/UI5/mcp-server/commit/d0dd2de03cefbab7d3ad135306928ee50779f89a))
* Bump @modelcontextprotocol/sdk from 1.18.2 to 1.19.1 ([da1f821](https://github.com/UI5/mcp-server/commit/da1f82173c74e3aa1159ab8210fc88a9e71f0d7e))
* Bump @modelcontextprotocol/sdk from 1.19.1 to 1.20.0 ([ab8def0](https://github.com/UI5/mcp-server/commit/ab8def008e55fc7241781f461efb3d2019dd8c20))
* Bump @ui5/linter from 1.20.1 to 1.20.2 ([a4f5c16](https://github.com/UI5/mcp-server/commit/a4f5c168bd62ef9614899ed73234e8aee84ec93f))
* Bump fast-xml-parser from 5.2.5 to 5.3.0 ([c17e08c](https://github.com/UI5/mcp-server/commit/c17e08c08aa716d8c55f1caac05e0a0b6a5708c3))
* Bump semver from 7.7.2 to 7.7.3 ([39692d2](https://github.com/UI5/mcp-server/commit/39692d2fdc697c32a37b59da14f78113eb656fbb))

## [0.1.2](https://github.com/UI5/mcp-server/compare/v0.1.1...v0.1.2) (2025-09-24)


### Features

* **ui5-linter:** Enable Manifest 2 checks ([#37](https://github.com/UI5/mcp-server/issues/37)) ([88f7db9](https://github.com/UI5/mcp-server/commit/88f7db9eeb53ce75af7060ae57f4c862629ebc49))


### Bug Fixes

* Root path check on Windows is now case-insensitive ([#49](https://github.com/UI5/mcp-server/issues/49)) ([12e9b7d](https://github.com/UI5/mcp-server/commit/12e9b7d352dec3e2f8748ecf88f0ec0c970beea5)), closes [#17](https://github.com/UI5/mcp-server/issues/17)


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.17.5 to 1.18.0 ([d0bf5a3](https://github.com/UI5/mcp-server/commit/d0bf5a3ecf1b8171df95a9c4b76de11959688909))
* Bump @modelcontextprotocol/sdk from 1.18.0 to 1.18.1 ([6164c52](https://github.com/UI5/mcp-server/commit/6164c523137f3db5a6ffb4e8096b674a2b2a447d))
* Bump @ui5/linter from 1.19.0 to 1.20.0 ([#30](https://github.com/UI5/mcp-server/issues/30)) ([155f3cf](https://github.com/UI5/mcp-server/commit/155f3cfb9c669eeef377b6e96bd146e562f06303))
* Bump @ui5/linter from 1.20.0 to 1.20.1 ([e2bc8b0](https://github.com/UI5/mcp-server/commit/e2bc8b07b97be8bcc032f5703cad993c73534266))
* Bump @ui5/logger from 4.0.1 to 4.0.2 ([84a66d8](https://github.com/UI5/mcp-server/commit/84a66d8bc76265695ae7a8ba053369392aed4368))
* Bump @ui5/project from 4.0.4 to 4.0.5 ([1a49b8c](https://github.com/UI5/mcp-server/commit/1a49b8c4456125c273d04c441f42934710efe555))
* Bump @ui5/project from 4.0.5 to 4.0.6 ([d304cdb](https://github.com/UI5/mcp-server/commit/d304cdb03f58164f198f71d2bf045ee806bd4036))

## [0.1.1](https://github.com/UI5/mcp-server/compare/v0.1.0...v0.1.1) (2025-09-04)


### Bug Fixes

* **get_api_reference:** Fix default version for projects without framework configuration ([3ab612f](https://github.com/UI5/mcp-server/commit/3ab612fb38e1156f144c8a06af45a8ec44f8266e))


### Dependencies

* Bump @modelcontextprotocol/sdk from 1.17.4 to 1.17.5 ([d69e129](https://github.com/UI5/mcp-server/commit/d69e129e5f2e33f94692bcde3495650be694a24a))

## [0.1.0](https://github.com/UI5/mcp-server/compare/v0.0.1...v0.1.0) (2025-09-03)


### Features

* Add sources ([a5a0638](https://github.com/UI5/mcp-server/commit/a5a06382e0b3b8b39beaf1f40e95f2d887b3b50b))
* Initial content ([#1](https://github.com/UI5/mcp-server/issues/1)) ([c88d09e](https://github.com/UI5/mcp-server/commit/c88d09e64d39f3b370af5fa8070d53fc9ac65522))
