import UploadForm from "./components/UploadForm";
import "cropperjs/dist/cropper.css";
import ImageQualityUpload from "./ImageQualityUpload";
function App() {
  return (
    <div>
      <UploadForm />
      <ImageQualityUpload />
    </div>
  );
}
export default App;
