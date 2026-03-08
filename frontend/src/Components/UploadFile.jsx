import { useState, useRef, useCallback } from "react";
import { predictDisease } from "../api/api";

const UploadFile = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleFile = useCallback((selectedFile) => {
        if (!selectedFile) return;
        if (!selectedFile.type.startsWith("image/")) {
            setError("Please upload an image file (jpg, png, etc.)");
            return;
        }
        setFile(selectedFile);
        setError(null);
        setResult(null);

        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(selectedFile);
    }, []);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback(
        (e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
            const droppedFile = e.dataTransfer.files[0];
            handleFile(droppedFile);
        },
        [handleFile]
    );

    const handleFileSelect = (e) => {
        handleFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return;
        setIsLoading(true);
        setError(null);
        setResult(null);
        try {
            const data = await predictDisease(file);
            setResult(data);
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setFile(null);
        setPreview(null);
        setResult(null);
        setError(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const getConfidenceColor = (confidence) => {
        if (confidence >= 0.9) return "text-emerald-400";
        if (confidence >= 0.7) return "text-yellow-400";
        return "text-red-400";
    };

    const getClassBadgeStyle = (cls) => {
        if (cls === "Healthy")
            return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
        if (cls === "Early Blight")
            return "bg-amber-500/20 text-amber-300 border-amber-500/30";
        return "bg-red-500/20 text-red-300 border-red-500/30";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            {/* Ambient glow effects */}
            <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-emerald-500/8 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-teal-500/8 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="w-full max-w-lg relative z-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-emerald-300 text-xs font-medium tracking-wider uppercase">
                            AI-Powered Detection
                        </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight">
                        Potato Disease
                        <span className="block bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                            Classifier
                        </span>
                    </h1>
                    <p className="text-slate-400 text-sm max-w-sm mx-auto">
                        Upload a potato leaf image to detect Early Blight, Late Blight, or
                        confirm a Healthy plant.
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl shadow-black/20 overflow-hidden">
                    {/* Drop Zone */}
                    {!preview ? (
                        <div
                            className={`m-4 sm:m-6 rounded-xl border-2 border-dashed transition-all duration-300 cursor-pointer group
                ${isDragging
                                    ? "border-emerald-400 bg-emerald-500/10 scale-[1.02]"
                                    : "border-slate-600 hover:border-emerald-500/50 hover:bg-slate-700/30"
                                }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4">
                                <div
                                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300
                    ${isDragging
                                            ? "bg-emerald-500/20 rotate-6 scale-110"
                                            : "bg-slate-700/50 group-hover:bg-emerald-500/10 group-hover:rotate-3"
                                        }`}
                                >
                                    <svg
                                        className={`w-8 h-8 transition-colors duration-300 ${isDragging
                                                ? "text-emerald-400"
                                                : "text-slate-400 group-hover:text-emerald-400"
                                            }`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M7 16a4 4 0 0 1-.88-7.903A5 5 0 1 1 15.9 6h.1a5 5 0 0 1 1 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                        />
                                    </svg>
                                </div>
                                <p className="text-white font-medium mb-1">
                                    {isDragging ? "Drop it here!" : "Drag & Drop your image"}
                                </p>
                                <p className="text-slate-500 text-sm">
                                    or{" "}
                                    <span className="text-emerald-400 underline underline-offset-2">
                                        click to browse
                                    </span>
                                </p>
                                <p className="text-slate-600 text-xs mt-3">
                                    Supports JPG, PNG, WEBP
                                </p>
                            </div>
                        </div>
                    ) : (
                        /* Preview Area */
                        <div className="m-4 sm:m-6 rounded-xl overflow-hidden relative group">
                            <img
                                src={preview}
                                alt="Leaf preview"
                                className="w-full h-56 sm:h-64 object-cover rounded-xl"
                            />
                            {/* Overlay with file info */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-xl flex items-end">
                                <div className="p-4 w-full flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                            <svg
                                                className="w-4 h-4 text-emerald-400"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M4 16l4.586-4.586a2 2 0 0 1 2.828 0L16 16m-2-2l1.586-1.586a2 2 0 0 1 2.828 0L20 14m-6-6h.01M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-white text-sm font-medium truncate max-w-[180px]">
                                                {file?.name}
                                            </p>
                                            <p className="text-slate-400 text-xs">
                                                {file && (file.size / 1024).toFixed(1)} KB
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleReset}
                                        className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-red-500/30 transition-colors cursor-pointer"
                                        title="Remove image"
                                    >
                                        <svg
                                            className="w-4 h-4 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="mx-4 sm:mx-6 mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-2">
                            <svg
                                className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 9v2m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"
                                />
                            </svg>
                            <p className="text-red-300 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Result */}
                    {result && (
                        <div className="mx-4 sm:mx-6 mb-4 p-4 rounded-xl bg-slate-700/30 border border-slate-600/30">
                            <p className="text-slate-400 text-xs uppercase tracking-wider mb-3">
                                Prediction Result
                            </p>
                            <div className="flex items-center justify-between">
                                <div>
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${getClassBadgeStyle(
                                            result.predicted_class
                                        )}`}
                                    >
                                        {result.predicted_class}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-slate-500 text-xs mb-0.5">Confidence</p>
                                    <p
                                        className={`text-2xl font-bold tabular-nums ${getConfidenceColor(
                                            result.confidence
                                        )}`}
                                    >
                                        {(result.confidence * 100).toFixed(1)}%
                                    </p>
                                </div>
                            </div>
                            {/* Confidence bar */}
                            <div className="mt-3 w-full h-1.5 rounded-full bg-slate-700 overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-700 ease-out ${result.confidence >= 0.9
                                            ? "bg-emerald-400"
                                            : result.confidence >= 0.7
                                                ? "bg-yellow-400"
                                                : "bg-red-400"
                                        }`}
                                    style={{ width: `${result.confidence * 100}%` }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Action Button */}
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                        {!result ? (
                            <button
                                onClick={handleUpload}
                                disabled={!file || isLoading}
                                className={`w-full py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 cursor-pointer
                  ${!file || isLoading
                                        ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                                        : "bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-400 hover:to-teal-400 hover:shadow-lg hover:shadow-emerald-500/25 active:scale-[0.98]"
                                    }`}
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg
                                            className="w-5 h-5 animate-spin"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                            />
                                        </svg>
                                        Analyzing...
                                    </span>
                                ) : (
                                    "Upload & Process"
                                )}
                            </button>
                        ) : (
                            <button
                                onClick={handleReset}
                                className="w-full py-3.5 rounded-xl font-semibold text-sm tracking-wide bg-slate-700 text-slate-300 hover:bg-slate-600 transition-all duration-300 cursor-pointer active:scale-[0.98]"
                            >
                                Analyze Another Image
                            </button>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-slate-600 text-xs mt-6">
                    Powered by TensorFlow · CNN Model v1
                </p>
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileSelect}
            />
        </div>
    );
};

export default UploadFile;