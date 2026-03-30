import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Analyzer() {
  const [image, setImage] = useState(null);
  const [base64, setBase64] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
      setBase64(reader.result.split(",")[1]);
    };

    if (file) reader.readAsDataURL(file);
  };

  const analyze = async () => {
    if (!base64) {
      setResult("กรุณาอัปโหลดรูปก่อน");
      return;
    }

    setLoading(true);
    setResult("Analyzing...");

    try {
      const response = await fetch(
        "https://serverless.roboflow.com/s-workspace-2gsnf/workflows/detect-count-and-visualize-3",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            api_key: "2HIhObqhiAL5VyBzE0Xb",
            inputs: {
              image: {
                type: "base64",
                value: base64
              }
            }
          })
        }
      );

      const data = await response.json();
      console.log(data);

      const predictions = data.outputs?.[0]?.predictions?.predictions;

      if (predictions && predictions.length > 0) {
        const insect = predictions[0].class;
        const confidence = (predictions[0].confidence * 100).toFixed(1);

        setResult(`ผลลัพธ์: ${insect} (${confidence}%)`);
      } else {
        setResult("ไม่พบผลลัพธ์");
      }

    } catch (err) {
      console.error(err);
      setResult("Error");
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>🔍 Analyze Image</h1>

      <input type="file" onChange={handleUpload} />

      <br /><br />

      {image && (
        <img
          src={image}
          alt="preview"
          style={{ width: "300px", borderRadius: "10px" }}
        />
      )}

      <br /><br />

      <button onClick={analyze} disabled={loading}>
        {loading ? "กำลังวิเคราะห์..." : "Analyze"}
      </button>

      <p>{result}</p>

      <br />

      <button onClick={() => navigate("/")}>
        ⬅ กลับหน้าแรก
      </button>
    </div>
  );
}