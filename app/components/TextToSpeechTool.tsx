/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";

const TextToSpeechTool = () => {
  const [text, setText] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setAudioUrl("");
    setError("");

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("Failed to fetch audio");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (err : any) {
      setError(err?.responce.error || "Something went wrong while generating the audio. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-bg-card rounded-xl shadow-sm border border-primary-200 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-primary-100">
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary text-center">
            Text to Speech Tool
          </h1>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-6">
          {/* Text Input */}
          <div>
            <label
              htmlFor="text-input"
              className="block text-sm font-medium text-text-secondary mb-2"
            >
              Enter your text
            </label>
            <textarea
              id="text-input"
              placeholder="Type your text here..."
              className="w-full px-4 py-3 rounded-lg border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none text-text-primary"
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !text.trim()}
            className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Voice"}
          </button>

          {/* Error Message */}
          {error && (
            <div className="w-full p-3 rounded-lg bg-red-100 border border-red-300 text-red-700 text-sm text-center">
              {error}
            </div>
          )}

          {/* Audio Player */}
          <div className="pt-4">
            <h2 className="text-lg font-medium text-text-primary mb-3">
              Audio Output
            </h2>
            <div className="bg-primary-50 rounded-lg border border-primary-200 p-6 flex items-center justify-center min-h-24">
              {audioUrl ? (
                <audio controls src={audioUrl} className="w-full" />
              ) : (
                <p className="text-text-tertiary text-center">
                  Generated audio will appear here
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextToSpeechTool;
