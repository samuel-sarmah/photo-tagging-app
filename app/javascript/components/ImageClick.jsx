import React, {useState} from "react";

function ImageClick({ imageUrl, onImageClick }) {
    const [coordinates, setCoordinates] = useState({ x: 0, y: 0 });

    const handleClick = (event) => {
        // Coordinates relative to the image element itself
        const offsetX = event.nativeEvent.offsetX;
        const offsetY = event.nativeEvent.offsetY;

        setCoordinates({ x: offsetX, y: offsetY });
        console.log('Relative to image:', { x: offsetX, y: offsetY });
        console.log('Relative to viewport:', { x: clientX, y: clientY });

        // Pass the coordinates to the parent
        onImageClick(offsetX, offsetY);
    }

    return (
        <div>
            <section className="jumbotron jumbotron-fluid text-center"></section>
                <div className="container py-5">
                    <img 
                        src={imageUrl} 
                        alt="Find Waldo"
                        onClick={handleClick}
                        style={{ 
                            maxWidth: '100%',
                            maxHeight: '80vh',
                            cursor: 'pointer', 
                            border: '1px solid black'}}
                    />
                </div>
            <section />
        </div>
    )
}

export default ImageClick;