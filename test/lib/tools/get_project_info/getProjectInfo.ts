import anyTest, {TestFn} from "ava";
import sinonGlobal from "sinon";
import type getProjectInfo from "../../../../src/tools/get_project_info/getProjectInfo.js";
import path from "node:path";
import {fileURLToPath} from "url";
import {GetProjectInfoResult} from "../../../../src/tools/get_project_info/schema.js";
import esmock from "esmock";
import {InvalidInputError} from "../../../../src/utils.js";
import {mkdtemp, mkdir, rm, writeFile} from "node:fs/promises";
import os from "node:os";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const linterFixturesPath = path.join(__dirname, "..", "..", "..", "fixtures", "run_ui5_linter");
const projectInfoFixturesPath = path.join(__dirname, "..", "..", "..", "fixtures", "get_project_info");

const test = anyTest as TestFn<{
	sinon: sinonGlobal.SinonSandbox;
	getProjectInfo: typeof getProjectInfo;
}>;

test.beforeEach(async (t) => {
	t.context.sinon = sinonGlobal.createSandbox();

	const getVersionInfoStub = t.context.sinon.stub().resolves({
		versions: {
			latest: {
				version: "1.138.1",
				support: "Maintenance",
				lts: false,
			},
			active: {
				version: "1.138.1",
				support: "Maintenance",
				lts: false,
			},
			1.138: {
				version: "1.138.1",
				support: "Maintenance",
				lts: false,
			},
			1.136: {
				version: "1.136.4",
				support: "Maintenance",
				lts: true,
			},
		},
	});

	const {default: getProjectInfo} = await esmock("../../../../src/tools/get_project_info/getProjectInfo.js", {
		"../../../../src/tools/get_version_info/getVersionInfo.js": getVersionInfoStub,
	});
	t.context.getProjectInfo = getProjectInfo;
});
test.afterEach.always((t) => {
	t.context.sinon.restore();
});

function cleanResult(res: GetProjectInfoResult) {
	res.projectDir = "<correct projectDir>";
}

test("Get project info", async (t) => {
	const projectPath = path.join(linterFixturesPath, "openui5-sample-app");
	const res = await t.context.getProjectInfo(projectPath);
	t.is(res.projectDir, projectPath);
	cleanResult(res);
	t.snapshot(res);
});

test("Get project info from file path", async (t) => {
	const projectPath = path.join(linterFixturesPath, "openui5-sample-app");
	const res = await t.context.getProjectInfo(path.join(projectPath, "webapp", "controller", "App.controller.js"));
	t.is(res.projectDir, projectPath);
	cleanResult(res);
	t.snapshot(res);
});

test("Get project info with version info", async (t) => {
	const projectPath = path.join(linterFixturesPath, "openui5-sample-app");
	const res = await t.context.getProjectInfo(projectPath, true);
	t.is(res.projectDir, projectPath);
	cleanResult(res);
	t.snapshot(res);
});

test("Incorrect project path", async (t) => {
	const projectPath = path.join(linterFixturesPath);
	await t.throwsAsync(async () => {
		await t.context.getProjectInfo(projectPath, true);
	}, {
		instanceOf: InvalidInputError,
		message:
			`Unable to find a UI5 project at ${projectPath}. ` +
			`Make sure the provided path is correct and contains a valid UI5 project`,
	});
});

test("Project without ui5.yaml", async (t) => {
	const projectPath = path.join(projectInfoFixturesPath, "basic-app");
	const res = await t.context.getProjectInfo(projectPath, true);
	t.is(res.projectDir, projectPath);
	cleanResult(res);
	t.snapshot(res);
});

test("Project with only ui5-deploy.yaml", async (t) => {
	const tempDir = await mkdtemp(path.join(os.tmpdir(), "ui5-mcp-deploy-"));
	t.teardown(() => rm(tempDir, {recursive: true, force: true}));

	await mkdir(path.join(tempDir, "webapp"), {recursive: true});
	await writeFile(path.join(tempDir, "webapp", "manifest.json"), JSON.stringify({
		"sap.app": {id: "deploy.only.app", type: "application"},
	}));
	await writeFile(path.join(tempDir, "ui5-deploy.yaml"), [
		"specVersion: \"4.0\"",
		"metadata:",
		"  name: deploy-only-app",
		"type: application",
		"framework:",
		"  name: OpenUI5",
		"  version: \"1.136.4\"",
		"  libraries:",
		"    - name: sap.m",
		"",
	].join("\n"));
	const filePath = path.join(tempDir, "webapp", "Component.js");
	await writeFile(filePath, "");

	const res = await t.context.getProjectInfo(tempDir, true);
	t.is(res.projectDir, tempDir);
	t.is(res.projectName, "deploy-only-app");
	t.is(res.frameworkName, "OpenUI5");
	t.is(res.frameworkVersion, "1.136.4");
	t.deepEqual(res.frameworkLibraries, ["sap.m"]);
	t.is(res.versionInfo?.supportStatus, "Maintenance");

	const resFromFile = await t.context.getProjectInfo(filePath);
	t.is(resFromFile.projectDir, tempDir);
	t.is(resFromFile.frameworkVersion, "1.136.4");
});

test("Prefers configuration with consumable framework version over snapshot ui5.yaml", async (t) => {
	const tempDir = await mkdtemp(path.join(os.tmpdir(), "ui5-mcp-snapshot-"));
	t.teardown(() => rm(tempDir, {recursive: true, force: true}));

	await mkdir(path.join(tempDir, "webapp"), {recursive: true});
	await writeFile(path.join(tempDir, "webapp", "manifest.json"), JSON.stringify({
		"sap.app": {id: "snapshot.app", type: "application"},
	}));
	await writeFile(path.join(tempDir, "ui5.yaml"), [
		"specVersion: \"4.0\"",
		"metadata:",
		"  name: snapshot-app",
		"type: application",
		"framework:",
		"  name: OpenUI5",
		"  version: \"1.138.0-SNAPSHOT\"",
		"",
	].join("\n"));
	await writeFile(path.join(tempDir, "ui5-deploy.yaml"), [
		"specVersion: \"4.0\"",
		"metadata:",
		"  name: snapshot-app",
		"type: application",
		"framework:",
		"  name: OpenUI5",
		"  version: \"1.136.4\"",
		"",
	].join("\n"));

	const res = await t.context.getProjectInfo(tempDir);
	t.is(res.frameworkVersion, "1.136.4");
});

test("Ignores ui5-workspace.yaml when resolving project config", async (t) => {
	const tempDir = await mkdtemp(path.join(os.tmpdir(), "ui5-mcp-workspace-"));
	t.teardown(() => rm(tempDir, {recursive: true, force: true}));

	await mkdir(path.join(tempDir, "webapp"), {recursive: true});
	await writeFile(path.join(tempDir, "webapp", "manifest.json"), JSON.stringify({
		"sap.app": {id: "workspace.app", type: "application"},
	}));
	await writeFile(path.join(tempDir, "ui5-workspace.yaml"), [
		"specVersion: workspace/1.0",
		"metadata:",
		"  name: my-workspace",
		"",
	].join("\n"));

	const res = await t.context.getProjectInfo(tempDir);
	t.is(res.projectName, "ui5-project-without-ui5-yaml");
	t.is(res.frameworkVersion, undefined);
});
