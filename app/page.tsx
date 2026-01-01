'use client'
import { useState } from 'react';
import Piano from './Piano';

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUploadedImage(imageUrl);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        🎹 Sheet Music Trainer
      </h1>

      {/* Upload Section */}
      <div className="max-w-2xl mx-auto mb-8">
        <label className="block w-full cursor-pointer">
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-12 text-center hover:border-blue-500 transition">
            <p className="text-xl mb-4">
              {uploadedImage ? '✅ Sheet music uploaded!' : '📄 Click to upload sheet music'}
            </p>
            <p className="text-sm text-gray-400">
              PNG or JPG only
            </p>
          </div>
          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Display Uploaded Image */}
      {uploadedImage && (
        <div className="max-w-4xl mx-auto bg-white p-4 rounded-lg mb-8">
          <img 
            src={uploadedImage} 
            alt="Uploaded sheet music"
            className="w-full h-auto"
          />
        </div>
      )}

      {/* Piano Keyboard */}
      <Piano />
    </div>
  );
}