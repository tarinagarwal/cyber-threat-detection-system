import {
  FiShield,
  FiAlertTriangle,
  FiCheckCircle,
  FiXCircle,
  FiInfo,
  FiImage,
  FiFile,
  FiGlobe,
} from "react-icons/fi";

export default function AnalysisModal({
  data,
  onClose,
}: {
  data: any;
  onClose: () => void;
}) {
  const result = data.result || {};

  const getThreatColor = (level: string) => {
    switch (level) {
      case "clean":
        return "bg-green-100 text-green-800 border-green-300";
      case "low":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "medium":
        return "bg-orange-100 text-orange-800 border-orange-300";
      case "high":
      case "critical":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getThreatIcon = (level: string) => {
    switch (level) {
      case "clean":
        return <FiCheckCircle className="text-3xl text-green-600" />;
      case "low":
        return <FiInfo className="text-3xl text-yellow-600" />;
      case "medium":
        return <FiAlertTriangle className="text-3xl text-orange-600" />;
      case "high":
      case "critical":
        return <FiXCircle className="text-3xl text-red-600" />;
      default:
        return <FiShield className="text-3xl text-gray-600" />;
    }
  };

  const renderURLScanResults = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <FiGlobe className="text-2xl text-blue-600" />
        <div>
          <p className="text-sm text-gray-600">Scanned URL</p>
          <p className="font-semibold text-gray-800 break-all">
            {result.url || "N/A"}
          </p>
        </div>
      </div>

      {result.scanner && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Scanner Used</p>
          <p className="font-semibold text-gray-800">{result.scanner}</p>
        </div>
      )}

      {result.is_safe === false && result.threats && (
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <h4 className="font-bold text-red-800 mb-3 flex items-center gap-2">
            <FiAlertTriangle /> Detected Threats
          </h4>
          <ul className="space-y-2">
            {result.threats.map((threat: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2 text-red-700">
                <span className="text-red-500 mt-1">•</span>
                <span className="font-medium">{threat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {result.message && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-600 mb-1">Message</p>
          <p className="text-gray-800">{result.message}</p>
        </div>
      )}

      {result.note && (
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <p className="text-sm text-gray-600 mb-1">Note</p>
          <p className="text-gray-800">{result.note}</p>
        </div>
      )}
    </div>
  );

  const renderFileScanResults = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <FiFile className="text-2xl text-purple-600" />
        <div>
          <p className="text-sm text-gray-600">Scanned File</p>
          <p className="font-semibold text-gray-800">
            {result.filename || "N/A"}
          </p>
        </div>
      </div>

      {result.scanner && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Scanner Used</p>
          <p className="font-semibold text-gray-800">{result.scanner}</p>
        </div>
      )}

      {result.is_clean === false && result.threat && (
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
            <FiAlertTriangle /> Threat Detected
          </h4>
          <p className="text-red-700 font-medium text-lg">{result.threat}</p>
        </div>
      )}

      {result.message && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-600 mb-1">Scan Result</p>
          <p className="text-gray-800 font-medium">{result.message}</p>
        </div>
      )}

      {result.warning && (
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <p className="text-sm text-gray-600 mb-1">⚠️ Warning</p>
          <p className="text-gray-800">{result.warning}</p>
        </div>
      )}

      {result.note && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-600 mb-1">ℹ️ Note</p>
          <p className="text-gray-800">{result.note}</p>
        </div>
      )}
    </div>
  );

  const renderPDFScanResults = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
        <FiFile className="text-2xl text-red-600" />
        <div>
          <p className="text-sm text-gray-600">Scanned PDF</p>
          <p className="font-semibold text-gray-800">
            {result.filename || "N/A"}
          </p>
        </div>
      </div>

      {result.hash && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">File Hash (SHA-256)</p>
          <p className="font-mono text-xs text-gray-800 break-all">
            {result.hash}
          </p>
        </div>
      )}

      {result.scanner && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Scanner Used</p>
          <p className="font-semibold text-gray-800">{result.scanner}</p>
        </div>
      )}

      {result.cached !== undefined && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-600 mb-1">Scan Type</p>
          <p className="text-gray-800">
            {result.cached
              ? "📦 Cached Result (Previously Scanned)"
              : "🆕 New Scan"}
          </p>
        </div>
      )}

      {result.positives !== undefined && result.total !== undefined && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-5 rounded-lg border border-blue-200">
          <h4 className="font-bold text-gray-800 mb-3">VirusTotal Detection</h4>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-800">
                {result.positives} / {result.total}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Engines detected threats
              </p>
            </div>
            <div className="text-right">
              <div
                className={`text-2xl font-bold ${
                  result.positives === 0
                    ? "text-green-600"
                    : result.positives <= 3
                    ? "text-yellow-600"
                    : result.positives <= 10
                    ? "text-orange-600"
                    : "text-red-600"
                }`}
              >
                {result.positives === 0
                  ? "✓ Clean"
                  : result.positives <= 3
                  ? "⚠ Low Risk"
                  : result.positives <= 10
                  ? "⚠ Medium Risk"
                  : "⛔ High Risk"}
              </div>
            </div>
          </div>
        </div>
      )}

      {result.stats && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-3">
            Detection Statistics
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(result.stats).map(([key, value]) => (
              <div
                key={key}
                className="bg-white p-3 rounded border border-gray-200"
              >
                <p className="text-xs text-gray-600 capitalize">{key}</p>
                <p className="text-lg font-bold text-gray-800">
                  {value as number}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {result.message && !result.positives && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-gray-800">{result.message}</p>
        </div>
      )}

      {result.analysis_id && (
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <p className="text-sm text-gray-600 mb-1">ℹ️ Analysis Status</p>
          <p className="text-gray-800">
            File uploaded for analysis. Results will be available shortly.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Analysis ID: {result.analysis_id}
          </p>
        </div>
      )}
    </div>
  );

  const renderImageScanResults = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
        <FiImage className="text-2xl text-indigo-600" />
        <div>
          <p className="text-sm text-gray-600">Scanned Image</p>
          <p className="font-semibold text-gray-800">
            {result.filename || "N/A"}
          </p>
        </div>
      </div>

      {result.format && (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-600 mb-1">Format</p>
            <p className="font-semibold text-gray-800">{result.format}</p>
          </div>
          {result.size && (
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600 mb-1">Dimensions</p>
              <p className="font-semibold text-gray-800">
                {result.size[0]} × {result.size[1]}
              </p>
            </div>
          )}
          {result.mode && (
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600 mb-1">Color Mode</p>
              <p className="font-semibold text-gray-800">{result.mode}</p>
            </div>
          )}
        </div>
      )}

      {result.exif_found && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-600 mb-1">📷 EXIF Metadata</p>
          <p className="text-gray-800">
            Found {result.exif_tags_count} EXIF tags in image
          </p>
        </div>
      )}

      {result.steganography_suspected !== undefined && (
        <div
          className={`p-5 rounded-lg border-2 ${
            result.steganography_suspected
              ? "bg-red-50 border-red-300"
              : "bg-green-50 border-green-300"
          }`}
        >
          <div className="flex items-center gap-3 mb-3">
            {result.steganography_suspected ? (
              <FiAlertTriangle className="text-3xl text-red-600" />
            ) : (
              <FiCheckCircle className="text-3xl text-green-600" />
            )}
            <div>
              <h4 className="font-bold text-lg text-gray-800">
                Steganography Analysis
              </h4>
              <p
                className={`text-sm ${
                  result.steganography_suspected
                    ? "text-red-700"
                    : "text-green-700"
                }`}
              >
                {result.steganography_suspected
                  ? "⚠️ Hidden data suspected"
                  : "✓ No hidden data detected"}
              </p>
            </div>
          </div>

          {result.warning && (
            <div className="bg-white p-3 rounded border border-red-200 mb-3">
              <p className="text-red-800 font-medium">{result.warning}</p>
            </div>
          )}

          {result.lsb_analysis && (
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <h5 className="font-semibold text-gray-800 mb-3">
                LSB (Least Significant Bit) Analysis
              </h5>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                  <span className="text-sm text-gray-700">🔴 Red Channel</span>
                  <span className="font-mono font-bold text-gray-800">
                    {result.lsb_analysis.red_channel}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="text-sm text-gray-700">
                    🟢 Green Channel
                  </span>
                  <span className="font-mono font-bold text-gray-800">
                    {result.lsb_analysis.green_channel}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                  <span className="text-sm text-gray-700">🔵 Blue Channel</span>
                  <span className="font-mono font-bold text-gray-800">
                    {result.lsb_analysis.blue_channel}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2 bg-purple-50 rounded border-2 border-purple-200">
                  <span className="text-sm font-semibold text-gray-700">
                    📊 Average
                  </span>
                  <span className="font-mono font-bold text-purple-800">
                    {result.lsb_analysis.average}
                  </span>
                </div>
                <div className="mt-3 p-3 bg-gray-50 rounded">
                  <p className="text-xs text-gray-600 mb-1">Confidence Level</p>
                  <p
                    className={`font-bold uppercase ${
                      result.lsb_analysis.confidence === "high"
                        ? "text-red-600"
                        : result.lsb_analysis.confidence === "medium"
                        ? "text-orange-600"
                        : "text-green-600"
                    }`}
                  >
                    {result.lsb_analysis.confidence}
                  </p>
                </div>
              </div>
              <div className="mt-3 p-3 bg-blue-50 rounded text-xs text-gray-700">
                <p className="font-semibold mb-1">ℹ️ What is LSB Analysis?</p>
                <p>
                  LSB analysis checks the least significant bits of pixel
                  values. Values close to 0.5 (0.48-0.52) in all channels often
                  indicate hidden data embedded using steganography techniques.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {result.scanner && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Scanner Used</p>
          <p className="font-semibold text-gray-800">{result.scanner}</p>
        </div>
      )}
    </div>
  );

  const renderResults = () => {
    // Determine scan type based on result properties
    if (result.threats || result.is_safe !== undefined) {
      // URL scan
      return renderURLScanResults();
    } else if (
      result.steganography_suspected !== undefined ||
      result.lsb_analysis
    ) {
      // Image scan
      return renderImageScanResults();
    } else if (result.positives !== undefined || result.stats) {
      // PDF/VirusTotal scan
      return renderPDFScanResults();
    } else if (result.is_clean !== undefined || result.threat) {
      // File scan
      return renderFileScanResults();
    } else {
      // Fallback to generic display
      return (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h4 className="font-semibold mb-2">Scan Results</h4>
          <pre className="text-xs bg-white p-3 rounded overflow-x-auto text-gray-700">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-xl">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FiShield className="text-3xl" />
              <div>
                <h2 className="text-2xl font-bold">Scan Analysis</h2>
                <p className="text-blue-100 text-sm">
                  Detailed security report
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <span className="text-3xl leading-none">×</span>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Threat Level Banner */}
          <div
            className={`p-5 rounded-xl border-2 flex items-center gap-4 ${getThreatColor(
              data.threat_level
            )}`}
          >
            {getThreatIcon(data.threat_level)}
            <div className="flex-1">
              <h3 className="font-bold text-xl mb-1">
                Threat Level: {data.threat_level?.toUpperCase() || "UNKNOWN"}
              </h3>
              <p className="text-sm opacity-80">
                {data.threat_level === "clean"
                  ? "No threats detected. This item appears to be safe."
                  : data.threat_level === "low"
                  ? "Minor concerns detected. Review the details below."
                  : data.threat_level === "medium"
                  ? "Moderate risk detected. Proceed with caution."
                  : data.threat_level === "high" ||
                    data.threat_level === "critical"
                  ? "High risk detected! Do not proceed without expert review."
                  : "Scan completed. Review the details below."}
              </p>
            </div>
          </div>

          {/* Scan Metadata */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600 mb-1">Scan ID</p>
              <p className="font-mono text-sm text-gray-800 truncate">
                {data.scan_id || "N/A"}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600 mb-1">Status</p>
              <p className="font-semibold text-gray-800 capitalize">
                {data.status || "Unknown"}
              </p>
            </div>
          </div>

          {/* Detailed Results */}
          {renderResults()}

          {/* Error Display */}
          {result.error && (
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                <FiXCircle /> Error
              </h4>
              <p className="text-red-700">{result.error}</p>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-gray-50 p-6 rounded-b-xl border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold transition-all shadow-lg hover:shadow-xl"
          >
            Close Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
