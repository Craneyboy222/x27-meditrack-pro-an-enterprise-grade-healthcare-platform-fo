import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (files: FileList) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setSelectedFiles(files);
      onUpload(files);
    }
  };

  return (
    <div className={className} aria-label="file upload">
      <input
        type="file"
        multiple
        onChange={handleFileChange}
        aria-label="file upload input"
      />
      {selectedFiles && <p>{selectedFiles.length} file(s) selected</p>}
    </div>
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;
