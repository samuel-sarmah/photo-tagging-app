import React, { useRef } from "react";

function ImageClick({ imageUrl, onImageClick }) {
    const imgRef = useRef(null);

    const handleClick = (event) => {
        const img = imgRef.current;
        if (!img) return;

        // Get displayed size
        const displayedWidth = img.clientWidth;
        const displayedHeight = img.clientHeight;

        // Get natural (original) size
        const naturalWidth = img.naturalWidth;
        const naturalHeight = img.naturalHeight;

        // Get click position relative to displayed image
        const clickX = event.nativeEvent.offsetX;
        const clickY = event.nativeEvent.offsetY;

        // Scale to original image coordinates
        const scaledX = Math.round((clickX / displayedWidth) * naturalWidth);
        const scaledY = Math.round((clickY / displayedHeight) * naturalHeight);

        console.log('Click:', { clickX, clickY, scaledX, scaledY, displayedWidth, naturalWidth });

        onImageClick(scaledX, scaledY);
    }

    return (
        <div className="d-flex justify-content-center">
            <img 
                ref={imgRef}
                src={imageUrl} 
                alt="Find Waldo"
                onClick={handleClick}
                style={{ 
                    maxWidth: '100%',
                    maxHeight: '80vh',
                    cursor: 'crosshair',
                    display: 'block'
                }}
            />
        </div>
    )
}

export default ImageClick;