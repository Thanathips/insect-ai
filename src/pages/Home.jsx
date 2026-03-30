import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>🦟 Insect Bite Analyzer</h1>
      <p>อัปโหลดรูปเพื่อวิเคราะห์รอยแมลงกัด</p>

      <button
        onClick={() => navigate("/analyzer")}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        เริ่มวิเคราะห์
      </button>
    </div>
  );
}