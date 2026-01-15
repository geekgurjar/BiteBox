import React, { useState } from 'react';

// Loader component
const Loader = () => (
    <div style={loaderStyle}></div>
);

// Inline styles for the loader
const loaderStyle = {
    border: '4px solid transparent',
    borderTopColor: '#ffffff',
    borderRadius: '50%',
    width: '16px',
    height: '16px',
    animation: 'spin 1s linear infinite',
};

// Keyframes for the loader animation
const keyframesStyle = `
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
`;

// Append keyframes to the document head
const appendKeyframes = () => {
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = keyframesStyle;
    document.head.appendChild(styleSheet);
};

// ButtonWithLoader component
const ButtonWithLoader = () => {
    const [loading, setLoading] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = () => {
        setLoading(true);
        // Simulate a 5-second loading time
        setTimeout(() => {
            setLoading(false);
        }, 5000);
    };

    // Call appendKeyframes on component mount
    React.useEffect(() => {
        appendKeyframes();
    }, []);

    const buttonStyle = {
        padding: '0.8rem 2rem',
        backgroundColor: '#009579',
        color: '#ffffff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        opacity: isHovered ? 0.7 : 1, // Change opacity on hover
        transition: 'opacity 0.2s ease', // Smooth transition for opacity
    };

    return (
        <button
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)} // Set hover state
            onMouseLeave={() => setIsHovered(false)} // Reset hover state
            style={buttonStyle}
        >
            {loading ? <Loader /> : 'Continue'}
        </button>
    );
};

export default ButtonWithLoader;
