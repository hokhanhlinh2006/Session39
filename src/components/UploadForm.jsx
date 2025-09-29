import React, { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";

const CLOUD_NAME = "your_cloud_name";
const UPLOAD_PRESET = "your_upload_preset";
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

export default function UploadForm() {
  const { register, handleSubmit, reset } = useForm();
  const [images, setImages] = useState([]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("file", data.image[0]);
      formData.append("upload_preset", UPLOAD_PRESET);

      const res = await axios.post(CLOUDINARY_URL, formData);

      setImages((prev) => [
        ...prev,
        {
          url: res.data.secure_url,
          public_id: res.data.public_id,
        },
      ]);

      reset();
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const handleDelete = async (public_id) => {
    try {
      await axios.post("http://localhost:4000/delete-image", { public_id });
      setImages((prev) => prev.filter((img) => img.public_id !== public_id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload & Delete Ảnh</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="file" {...register("image", { required: true })} />
        <button type="submit">Upload</button>
      </form>

      <div style={{ marginTop: "20px" }}>
        {images.map((img) => (
          <div key={img.public_id} style={{ marginBottom: "10px" }}>
            <img src={img.url} alt="uploaded" width="200" />
            <br />
            <button onClick={() => handleDelete(img.public_id)}>Xoá ảnh</button>
          </div>
        ))}
      </div>
    </div>
  );
}
