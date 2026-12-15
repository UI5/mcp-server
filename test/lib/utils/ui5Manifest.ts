import anyTest, {TestFn} from "ava";
import sinonGlobal from "sinon";
import esmock from "esmock";
import type {MappingFile} from "@ui5/manifest";

const test = anyTest as TestFn<{
	sinon: sinonGlobal.SinonSandbox;
	fetchCdnStub: sinonGlobal.SinonStub;
	getLatestManifestVersion: typeof import("../../../src/utils/ui5Manifest.js").getLatestManifestVersion;
	getManifestSchema: typeof import("../../../src/utils/ui5Manifest.js").getManifestSchema;
}>;

test.beforeEach(async (t) => {
	t.context.sinon = sinonGlobal.createSandbox();

	const fetchCdnStub = t.context.sinon.stub();
	t.context.fetchCdnStub = fetchCdnStub;

	// Import the module with mocked dependencies
	const {getLatestManifestVersion, getManifestSchema} = await esmock("../../../src/utils/ui5Manifest.js", {
		"../../../src/utils/cdnHelper.js": {
			fetchCdn: fetchCdnStub,
		},
	});

	t.context.getLatestManifestVersion = getLatestManifestVersion;
	t.context.getManifestSchema = getManifestSchema;
});

test.afterEach.always((t) => {
	t.context.sinon.restore();
});

const versionMapping: MappingFile = {
	$byUI5Version: {
		1.149: {maxSchemaVersion: {1: "1.87.0", 2: "2.9.0"}},
		1.155: {maxSchemaVersion: {1: "1.92.0", 2: "2.14.0"}},
		1.154: {maxSchemaVersion: {1: "1.91.4", 2: "2.13.0"}},
	},
};

test("getLatestManifestVersion derives the latest v1 version from the nested mapping", async (t) => {
	const {fetchCdnStub, getLatestManifestVersion} = t.context;
	fetchCdnStub.resolves(versionMapping);

	t.is(await getLatestManifestVersion(), "1.92.0");
	t.true(fetchCdnStub.calledOnce);
});

test("getLatestManifestVersion selects the requested schema major using semantic version order", async (t) => {
	const {fetchCdnStub, getLatestManifestVersion} = t.context;
	fetchCdnStub.resolves(versionMapping);

	t.is(await getLatestManifestVersion(2), "2.14.0");
});

for (const [name, mapping] of Object.entries({
	"legacy mapping": {latest: "1.75.1", 1.137: "1.75.1"},
	"null nested mapping": {$byUI5Version: null, latest: "1.75.1", 1.137: "1.75.1"},
})) {
	test("getLatestManifestVersion derives the latest version from a " + name, async (t) => {
		const {fetchCdnStub, getLatestManifestVersion} = t.context;
		fetchCdnStub.resolves(mapping);

		t.is(await getLatestManifestVersion(), "1.75.1");
	});
}

test("getLatestManifestVersion ignores conflicting legacy entries", async (t) => {
	const {fetchCdnStub, getLatestManifestVersion} = t.context;
	fetchCdnStub.resolves({...versionMapping, latest: "1.99.0", 1.156: "1.99.0"} satisfies MappingFile);

	t.is(await getLatestManifestVersion(), "1.92.0");
});

test("getLatestManifestVersion uses cache on subsequent calls", async (t) => {
	const {fetchCdnStub, getLatestManifestVersion} = t.context;
	fetchCdnStub.resolves(versionMapping);

	t.is(await getLatestManifestVersion(), "1.92.0");
	t.is(await getLatestManifestVersion(2), "2.14.0");
	t.true(fetchCdnStub.calledOnce);
});

test("getLatestManifestVersion handles fetch errors", async (t) => {
	const {fetchCdnStub, getLatestManifestVersion} = t.context;
	fetchCdnStub.rejects(new Error("Network error"));

	await t.throwsAsync(() => getLatestManifestVersion(), {message: "Network error"});
	t.true(fetchCdnStub.calledOnce);
});

for (const [name, mapping] of Object.entries({
	"empty mapping": {$byUI5Version: {}},
	"empty nested mapping with legacy entries": {$byUI5Version: {}, latest: "1.75.1", 1.137: "1.75.1"},
	"missing schema major": {$byUI5Version: {1.155: {maxSchemaVersion: {2: "2.14.0"}}}},
})) {
	test("getLatestManifestVersion rejects " + name, async (t) => {
		const {fetchCdnStub, getLatestManifestVersion} = t.context;
		fetchCdnStub.resolves(mapping);

		await t.throwsAsync(() => getLatestManifestVersion(), {
			message: "Could not determine latest manifest version.",
		});
	});
}

test("getManifestSchema throws error for unsupported versions 1.x.x versions", async (t) => {
	const {getManifestSchema, fetchCdnStub} = t.context;

	await t.throwsAsync(
		async () => {
			await getManifestSchema("1.47.0");
		},
		{
			message: "Manifest version '1.47.0' is not supported. Please upgrade to a newer one.",
		}
	);

	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/main/mapping.json")
		.resolves({
			$byUI5Version: {
				"1.86": {maxSchemaVersion: {1: "1.30.0"}},
				"1.115": {maxSchemaVersion: {1: "1.55.0"}},
				"1.130": {maxSchemaVersion: {1: "1.67.0"}},
				"1.131": {maxSchemaVersion: {1: "1.68.0"}},
				"1.132": {maxSchemaVersion: {1: "1.69.0"}},
			},
		});

	await t.throwsAsync(
		async () => {
			await getManifestSchema("1.45.0");
		},
		{
			message: "Manifest version '1.45.0' is not supported. Please upgrade to a newer one." +
				"\nSupported versions are: 1.55.0, 1.67.0, 1.68.0, 1.69.0.",
		}
	);

	await t.notThrowsAsync(async () => {
		await getManifestSchema("1.69.0");
	});

	await t.notThrowsAsync(async () => {
		await getManifestSchema("2.0.0");
	});
});

test("getManifestSchema hints include both schema majors and ignore legacy entries", async (t) => {
	const {getManifestSchema, fetchCdnStub} = t.context;
	const mapping: MappingFile = {
		$byUI5Version: {
			1.155: {maxSchemaVersion: {1: "1.92.0", 2: "2.14.0"}},
			1.154: {maxSchemaVersion: {1: "1.91.4", 2: "2.13.0"}},
			1.153: {maxSchemaVersion: {1: "1.91.4", 2: "2.13.0"}},
			1.108: {maxSchemaVersion: {1: "1.48.0"}},
		},
	};
	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/main/mapping.json")
		.resolves({...mapping, latest: "1.99.0", 1.156: "1.99.0"} satisfies MappingFile);

	await t.throwsAsync(() => getManifestSchema("1.47.0"), {
		message: "Manifest version '1.47.0' is not supported. Please upgrade to a newer one." +
			"\nSupported versions are: 1.92.0, 2.14.0, 1.91.4, 2.13.0.",
	});
});

test("getManifestSchema hints validate, filter, and deduplicate legacy versions", async (t) => {
	const {getManifestSchema, fetchCdnStub} = t.context;
	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/main/mapping.json")
		.resolves({
			latest: "1.75.1",
			1.137: "1.75.1",
			1.108: "1.48.1",
			1.107: "1.48.0",
			1.106: "invalid",
			1.105: 42,
		});

	await t.throwsAsync(() => getManifestSchema("1.47.0"), {
		message: "Manifest version '1.47.0' is not supported. Please upgrade to a newer one." +
			"\nSupported versions are: 1.75.1, 1.48.1.",
	});
});

test("getManifestSchema ignores malformed nested entries and invalid version values", async (t) => {
	const {getManifestSchema, fetchCdnStub} = t.context;
	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/main/mapping.json")
		.resolves({
			$byUI5Version: {
				1.155: {maxSchemaVersion: {1: "1.92.0", 2: "invalid", 3: null, 4: 42}},
				1.154: {},
				1.153: null,
			},
		});

	await t.throwsAsync(() => getManifestSchema("1.47.0"), {
		message: "Manifest version '1.47.0' is not supported. Please upgrade to a newer one." +
			"\nSupported versions are: 1.92.0.",
	});
});

test("getManifestSchema omits the hint when no supported versions are mapped", async (t) => {
	const {getManifestSchema, fetchCdnStub} = t.context;
	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/main/mapping.json")
		.resolves({$byUI5Version: {1.108: {maxSchemaVersion: {1: "1.48.0"}}}} satisfies MappingFile);

	await t.throwsAsync(() => getManifestSchema("1.47.0"), {
		message: "Manifest version '1.47.0' is not supported. Please upgrade to a newer one.",
	});
});

test("getManifestSchema fetches schema for specific version", async (t) => {
	const {fetchCdnStub, getManifestSchema} = t.context;
	const mockSchema = {
		$schema: "https://json-schema.org/draft/2020-12/schema",
		type: "object",
	};

	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/v1.69.0/schema.json")
		.resolves(mockSchema);

	const schema = await getManifestSchema("1.69.0");

	t.deepEqual(schema, mockSchema);
	t.true(fetchCdnStub.calledOnce);
});

test("getManifestSchema uses cache on subsequent calls", async (t) => {
	const {fetchCdnStub, getManifestSchema} = t.context;
	const mockSchema = {
		$schema: "https://json-schema.org/draft/2020-12/schema",
		type: "object",
	};

	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/v1.69.0/schema.json")
		.resolves(mockSchema);

	const schema1 = await getManifestSchema("1.69.0");
	const schema2 = await getManifestSchema("1.69.0");

	t.deepEqual(schema1, mockSchema);
	t.deepEqual(schema2, mockSchema);
	t.true(fetchCdnStub.calledOnce);
});

test("getManifestSchema handles fetch errors", async (t) => {
	const {fetchCdnStub, getManifestSchema} = t.context;

	// Mock fetch error
	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/main/mapping.json")
		.rejects(new Error("Mapping.json error"));

	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/v1.69.0/schema.json")
		.rejects(new Error("Network error"));

	await t.throwsAsync(
		async () => {
			await getManifestSchema("1.69.0");
		},
		{
			message: "Failed to fetch schema for manifest version '1.69.0': Network error",
		}
	);
	t.true(fetchCdnStub.calledTwice);
});

test("getManifestSchema handles fetch errors and gives more details about supported versions", async (t) => {
	const {fetchCdnStub, getManifestSchema} = t.context;

	// Mock fetch error
	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/main/mapping.json")
		.resolves({
			$byUI5Version: {
				1.133: {maxSchemaVersion: {1: "1.70.0"}},
				1.134: {maxSchemaVersion: {1: "1.71.0"}},
			},
		});

	fetchCdnStub.withArgs("https://raw.githubusercontent.com/UI5/manifest/v1.69.0/schema.json")
		.rejects(new Error("Network error"));

	await t.throwsAsync(
		async () => {
			await getManifestSchema("1.69.0");
		},
		{
			message: "Failed to fetch schema for manifest version '1.69.0': Network error" +
				"\nSupported versions are: 1.70.0, 1.71.0.",
		}
	);
	t.true(fetchCdnStub.calledTwice);
});
