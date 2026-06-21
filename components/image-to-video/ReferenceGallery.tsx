"use client";

//============== Import ==============//

import UploadBox from "./UploadBox";

//============== Types ==============//

interface ReferenceGalleryProps {
  referenceImages: File[];
  addReferenceImage: (file: File | null) => void;
  removeReferenceImage: (index: number) => void;
}

//============== Component ==============//

export default function ReferenceGallery({
  referenceImages,
  addReferenceImage,
  removeReferenceImage,
}: ReferenceGalleryProps) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Reference Image
        </p>

        <span className="text-xs text-slate-500">
          {referenceImages.length} / 3
        </span>
      </div>

      <div
        className="
          flex
          items-start
          justify-start
          gap-2
          w-full
        "
      >
        {referenceImages.map((file, index) => (
          <UploadBox
            key={index}
            file={file}
            onChange={() => {}}
            onRemove={() => removeReferenceImage(index)}
          />
        ))}

        {referenceImages.length < 3 && (
          <UploadBox file={null} onChange={addReferenceImage} />
        )}
      </div>
    </div>
  );
}
