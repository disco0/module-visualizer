export { parseArgs as parseFlags } from "jsr:@std/cli/parse-args";
export * as file_server from "jsr:@std/http/file-server";

export * as entities from "https://deno.land/x/html_entities@v1.0/lib/xml-entities.js";

export { SubProcess, type SubprocessErrorData } from "https://crux.land/76Sb6W#sub-process";
export { filesize } from "https://crux.land/6wZ5Sz#filesize@v1";

// maybe someday we actually use deno_graph's code too
export type {
  ModuleGraphJson,
  ModuleJson,
} from 'jsr:@deno/graph' // "https://deno.land/x/deno_graph@0.69.6/types.ts";

export {
  trace,
  context,
  type Context,
} from 'jsr:@cloudydeno/opentelemetry'
// "https://deno.land/x/observability@v0.10.0/opentelemetry/api.js";

export {
  httpTracer,
} from 'jsr:@cloudydeno/opentelemetry/instrumentation/http-server.ts'
// "https://deno.land/x/observability@v0.10.0/instrumentation/http-server.ts";
