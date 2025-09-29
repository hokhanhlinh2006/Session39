import React, { useState } from "react";
import axios from "axios";
import Resizer from "react-image-file-resizer";

const CLOUD_NAME = "your_cloud_name"; // thay bằng Cloudinary cloud_name
const UPLOAD_PRESET = "your_upload_preset"; // thay bằng upload_preset
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

export default function ImageQualityUpload() {
  const [image, setImage] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);

  // Nén ảnh (resize + giảm chất lượng)
  const resizeFile = (file) =>
    new Promise((resolve) => {
      Resizer.imageFileResizer(
        file,
        800, // max width
        800, // max height
        "JPEG", // format
        70, // quality (0-100)
        0, // rotation
        (uri) => {
          resolve(uri);
        },
        "file" // output dạng File
      );
    });

  const handleChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const resized = await resizeFile(file);
      setImage(resized);
    }
  };

  const handleUpload = async () => {
    if (!image) return;
    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await axios.post(CLOUDINARY_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUploadedImage(res.data.secure_url);
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload Ảnh với Chất Lượng Nén</h2>
      <input type="file" accept="image/*" onChange={handleChange} />
      <br />
      {image && (
        <button style={{ marginTop: 10 }} onClick={handleUpload}>
          Upload
        </button>
      )}
      {uploadedImage && (
        <div style={{ marginTop: 20 }}>
          <h3>Ảnh đã upload:</h3>
          <img src={uploadedImage} alt="uploaded" width="300" />
        </div>
      )}
    </div>
  );
}
