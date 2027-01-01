"use client";

import { useState } from "react";
import {
  v1 as uuidv1,
  v4 as uuidv4,
  v6 as uuidv6,
  v7 as uuidv7,
  validate as uuidValidate,
  version as uuidVersion,
} from "uuid";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Info,
  RefreshCw,
  Trash2,
  XCircle,
} from "lucide-react";

type UuidVersionOption = "v4" | "v7" | "v1" | "v6";

const GENERATORS: Record<UuidVersionOption, () => string> = {
  v4: uuidv4,
  v7: uuidv7,
  v1: uuidv1,
  v6: uuidv6,
};

function normalizeUuidInput(raw: string): string {
  const trimmed = raw.trim();
  if (/^[0-9a-fA-F]{32}$/.test(trimmed)) {
    return `${trimmed.slice(0, 8)}-${trimmed.slice(8, 12)}-${trimmed.slice(
      12,
      16
    )}-${trimmed.slice(16, 20)}-${trimmed.slice(20)}`;
  }
  return trimmed;
}

function extractV7Timestamp(uuid: string): string | null {
  try {
    const hex = uuid.replaceAll("-", "").slice(0, 12);
    const ms = Number.parseInt(hex, 16);
    if (Number.isNaN(ms)) return null;
    return new Date(ms).toISOString();
  } catch {
    return null;
  }
}

function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!value}
      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors shrink-0"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          {label}
        </>
      )}
    </button>
  );
}

export default function UuidToolsPage() {
  const [selectedVersion, setSelectedVersion] =
    useState<UuidVersionOption>("v4");
  const [input, setInput] = useState("");
  const [bulkCount, setBulkCount] = useState<number>(5);
  const [bulkList, setBulkList] = useState<string[]>([]);
  const [showReference, setShowReference] = useState(false);

  const normalized = normalizeUuidInput(input);
  const isValid = normalized.length > 0 && uuidValidate(normalized);
  const detectedVersion = isValid ? uuidVersion(normalized) : null;
  const v7Timestamp =
    isValid && detectedVersion === 7 ? extractV7Timestamp(normalized) : null;

  const formats = isValid
    ? [
        { label: "Standard (Lowercase)", value: normalized.toLowerCase() },
        { label: "Uppercase", value: normalized.toUpperCase() },
        {
          label: "No Hyphens (Lowercase)",
          value: normalized.replaceAll("-", "").toLowerCase(),
        },
        {
          label: "No Hyphens (Uppercase)",
          value: normalized.replaceAll("-", "").toUpperCase(),
        },
        { label: "URN", value: `urn:uuid:${normalized.toLowerCase()}` },
      ]
    : [];

  const handleGenerate = () => {
    setInput(GENERATORS[selectedVersion]());
  };

  const handleBulkGenerate = () => {
    const gen = GENERATORS[selectedVersion];
    setBulkList(Array.from({ length: bulkCount }, () => gen()));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          UUID Tools
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Generate, validate, normalize, and format UUIDs (v1, v4, v6, v7).
        </p>
      </div>

      {/* Single UUID Generator & Inspector */}
      <section className="rounded-xl bg-white border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Version
            </span>
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {(["v4", "v7", "v1", "v6"] as UuidVersionOption[]).map((ver) => (
                <button
                  key={ver}
                  type="button"
                  onClick={() => setSelectedVersion(ver)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    selectedVersion === ver
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {ver.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Generate {selectedVersion.toUpperCase()}
            </button>
            {input && (
              <button
                type="button"
                onClick={() => setInput("")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste a UUID (with or without hyphens) or click Generate"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <CopyButton value={normalized} label="Copy" />
        </div>

        {/* Validation Status */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {input.trim().length === 0 ? (
            <span className="text-slate-500">
              Waiting for input — supports standard and 32-char hex UUIDs.
            </span>
          ) : isValid ? (
            <>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Valid UUID
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-3 py-1 font-medium text-slate-700">
                Version: v{detectedVersion}
              </span>
              {v7Timestamp && (
                <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 px-3 py-1 font-mono text-blue-700">
                  Timestamp: {v7Timestamp}
                </span>
              )}
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 font-semibold text-rose-700">
              <XCircle className="h-3.5 w-3.5" />
              Invalid UUID
            </span>
          )}
        </div>

        {/* Formatted Outputs */}
        {isValid && (
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            {formats.map((item) => (
              <div
                key={item.label}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    {item.label}
                  </p>
                  <p className="font-mono text-sm text-slate-900 break-all">
                    {item.value}
                  </p>
                </div>
                <CopyButton value={item.value} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bulk Generator */}
      <section className="rounded-xl bg-white border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Bulk Generator
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Generate multiple {selectedVersion.toUpperCase()} UUIDs at once.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {[5, 10, 25].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setBulkCount(count)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                    bulkCount === count
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleBulkGenerate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              Generate {bulkCount}
            </button>

            {bulkList.length > 0 && (
              <>
                <CopyButton value={bulkList.join("\n")} label="Copy All" />
                <button
                  type="button"
                  onClick={() => setBulkList([])}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Clear
                </button>
              </>
            )}
          </div>
        </div>

        {bulkList.length > 0 && (
          <pre className="rounded-lg bg-slate-50 border border-slate-200 p-4 font-mono text-xs sm:text-sm text-slate-800 overflow-x-auto leading-relaxed">
            {bulkList.join("\n")}
          </pre>
        )}
      </section>

      {/* Collapsible Reference (URN & UUID Versions) */}
      <section className="rounded-xl bg-white border border-slate-200 shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowReference((prev) => !prev)}
          aria-expanded={showReference}
          className="w-full flex items-center justify-between gap-3 px-6 py-4 text-left hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Info className="h-4 w-4 text-blue-600 shrink-0" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                UUID Versions &amp; URN Reference
              </h2>
              <p className="text-xs text-slate-500">
                Click to compare v1, v3, v4, v5, v6, v7, v8 and learn what URN
                means.
              </p>
            </div>
          </div>
          {showReference ? (
            <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
          )}
        </button>

        {showReference && (
          <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-6 text-sm text-slate-700">
            <div>
              <h3 className="font-semibold text-slate-900">
                What is URN (Uniform Resource Name)?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                A URN identifies a resource by name rather than location
                (unlike a URL). Under RFC 9562 / RFC 4122, a UUID in URN form
                looks like{" "}
                <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                  urn:uuid:550e8400-e29b-41d4-a716-446655440000
                </code>
                , commonly used in XML/JSON schemas, OpenAPI specs, CloudEvents,
                and distributed APIs.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-2">
                UUID Version Differences
              </h3>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Version</th>
                      <th className="px-3 py-2 font-semibold">Generation</th>
                      <th className="px-3 py-2 font-semibold">Sortable</th>
                      <th className="px-3 py-2 font-semibold">Best Use Case</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                        v1
                      </td>
                      <td className="px-3 py-2">Timestamp + MAC address</td>
                      <td className="px-3 py-2">No</td>
                      <td className="px-3 py-2">
                        Legacy systems (exposes MAC &amp; time)
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                        v3
                      </td>
                      <td className="px-3 py-2">MD5(namespace + name)</td>
                      <td className="px-3 py-2">No</td>
                      <td className="px-3 py-2">
                        Legacy deterministic IDs
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                        v4
                      </td>
                      <td className="px-3 py-2">122 random bits</td>
                      <td className="px-3 py-2">No</td>
                      <td className="px-3 py-2">
                        API tokens, request &amp; idempotency keys
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                        v5
                      </td>
                      <td className="px-3 py-2">SHA-1(namespace + name)</td>
                      <td className="px-3 py-2">No</td>
                      <td className="px-3 py-2">
                        Deterministic IDs from a string/URL
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                        v6
                      </td>
                      <td className="px-3 py-2">
                        Reordered v1 (big-endian time)
                      </td>
                      <td className="px-3 py-2">Yes</td>
                      <td className="px-3 py-2">
                        Sortable upgrade for v1 systems
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                        v7
                      </td>
                      <td className="px-3 py-2">
                        48-bit Unix ms + random bits
                      </td>
                      <td className="px-3 py-2">Yes</td>
                      <td className="px-3 py-2">
                        Modern default for DB primary keys
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                        v8
                      </td>
                      <td className="px-3 py-2">Custom / vendor-specific</td>
                      <td className="px-3 py-2">Depends</td>
                      <td className="px-3 py-2">
                        Custom internal ID schemes
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
