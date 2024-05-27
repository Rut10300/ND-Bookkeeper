import React from 'react';

function SingleFile({ file }) {
    async function displayPDFContentFromPath(filePath) {
    }

    return (
        <div>
            <button onClick={() => displayPDFContentFromPath(file.save_path)}>{file.name}</button>
        </div>
    );
}

export default SingleFile;
