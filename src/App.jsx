import React, { useState } from "react";
import axios from "axios";
import { Upload, CheckCircle, XCircle } from "lucide-react";

export default function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState({ loading: false, success: null, message: "" });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/json") {
      setFile(selectedFile);
      setStatus({ loading: false, success: null, message: "" });
    } else {
      setFile(null);
      setStatus({ loading: false, success: false, message: "Only JSON files are allowed." });
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setStatus({ loading: false, success: false, message: "Please select a JSON file first." });

    const formData = new FormData();
    formData.append("file", file);

    try {
      setStatus({ loading: true, success: null, message: "" });
      const response = await axios.post("/api/upload-json", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus({ loading: false, success: true, message: "File uploaded successfully!" });
    } catch (err) {
      setStatus({ loading: false, success: false, message: "Upload failed. Try again." });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg text-center">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">
          Upload JSON File
        </h1>

        <form onSubmit={handleUpload} className="space-y-5">
          <label
            htmlFor="fileInput"
            className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 transition"
          >
            <Upload className="w-10 h-10 text-blue-500 mb-2" />
            <p className="text-gray-700 font-medium">
              {file ? file.name : "Click to select your JSON file"}
            </p>
            <input
              id="fileInput"
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          <button
            type="submit"
            disabled={status.loading || !file}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition disabled:opacity-50"
          >
            {status.loading ? "Uploading..." : "Upload"}
          </button>
        </form>

        {/* Status message */}
        {status.message && (
          <div
            className={`flex items-center justify-center gap-2 mt-5 text-sm ${
              status.success
                ? "text-green-600"
                : status.success === false
                ? "text-red-500"
                : "text-gray-600"
            }`}
          >
            {status.success ? (
              <CheckCircle className="w-5 h-5" />
            ) : status.success === false ? (
              <XCircle className="w-5 h-5" />
            ) : null}
            <span>{status.message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
