import React, { useRef, useState } from "react";
import { Cropper } from "react-cropper";
import axios from "axios";

const CLOUD_NAME = "your_cloud_name"; // Cloudinary cloud_name
const UPLOAD_PRESET = "your_upload_preset"; // Cloudinary preset
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

export default function ImageCropUpload() {
  const cropperRef = useRef(null);
  const [image, setImage] = useState(null);
  const [croppedImage, setCroppedImage] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);

  // Lấy file từ input
  const onSelectFile = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result); // base64
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Crop ảnh
  const cropImage = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const canvas = cropper.getCroppedCanvas({
        width: 400, // resize chiều rộng
        height: 400, // resize chiều cao
      });
      setCroppedImage(canvas.toDataURL());
    }
  };

  // Upload ảnh crop lên Cloudinary
  const uploadImage = async () => {
    if (!croppedImage) return;

    const blob = await fetch(croppedImage).then((res) => res.blob());
    const formData = new FormData();
    formData.append("file", blob);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await axios.post(CLOUDINARY_URL, formData);
      setUploadedImage(res.data.secure_url);
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Crop & Upload Ảnh</h2>
      
      <input type="file" accept="image/*" onChange={onSelectFile} />
      
      {image && (
        <div style={{ marginTop: 20 }}>
          <Cropper
            src={image}
            style={{ height: 400, width: "100%" }}
            initialAspectRatio={1}
            guides={true}
            ref={cropperRef}
            viewMode={1}
          />
          <button onClick={cropImage} style={{ marginTop: 10 }}>
            Crop Ảnh
          </button>
        </div>
      )}

      {croppedImage && (
        <div style={{ marginTop: 20 }}>
          <h3>Ảnh sau khi crop:</h3>
          <img src={croppedImage} alt="Cropped" style={{ maxWidth: "100%" }} />
          <br />
          <button onClick={uploadImage} style={{ marginTop: 10 }}>
            Upload lên Cloudinary
          </button>
        </div>
      )}

      {uploadedImage && (
        <div style={{ marginTop: 20 }}>
          <h3>Ảnh đã upload thành công:</h3>
          <img src={uploadedImage} alt="Uploaded" width="300" />
        </div>
      )}
    </div>
  );
}
