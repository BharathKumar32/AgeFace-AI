import { useState } from "react";
import { useAuth } from "./AuthContext";

function Ai() {
  const [image, setImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { logout } = useAuth();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImage(URL.createObjectURL(file)); // local preview
      setError(null);
    }
  };

  const sendToBackend = async (mode) => {
    if (!selectedFile) {
      alert("Upload an image first");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("image", selectedFile);
    formData.append("mode", mode);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/process/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.image_url) {
        // ✅ Add timestamp to force React to reload the image
        // Without this, browser sees same URL and shows cached old image
        setImage("http://127.0.0.1:8000" + data.image_url + "?t=" + Date.now());
      } else {
        setError(data.error || "Processing failed");
      }
    } catch (err) {
      console.error("FULL ERROR:", err);
      console.error("ERROR NAME:", err.name);
      console.error("ERROR MESSAGE:", err.message);
      setError("Server error: " + err.message);
      console.error(err);
      setError("Cannot reach server. Make sure Django is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="title">AgeFace AI</h1>
      <p className="subtitle">See your future self</p>

      <div className="upload-box">
        <input type="file" accept="image/*" onChange={handleUpload} />
        <p>Upload your photo</p>
      </div>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
      )}

      {image && (
        <div className="preview">
          {/* ✅ Show loading overlay while processing */}
          {loading ? (
            <p style={{ textAlign: "center" }}>Processing... please wait</p>
          ) : (
            <img src={image} alt="preview" style={{ maxWidth: "400px" }} />
          )}

          <div className="buttons">
            <button onClick={() => sendToBackend("young")} disabled={loading}>
              Young
            </button>
            <button onClick={() => sendToBackend("old")} disabled={loading}>
              Old
            </button>
            <button onClick={() => sendToBackend("very_old")} disabled={loading}>
              Very Old
            </button>
          </div>
        </div>
      )}

      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Ai;