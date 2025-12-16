import Spline from '@splinetool/react-spline';
import { useState } from 'react';
import ErrorBoundary from './ErrorBoundary';

const FallbackView = () => (
    <div className="spline-fallback" style={{
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 50%, #1a1a3a 0%, #050510 100%)',
        position: 'relative',
        overflow: 'hidden'
    }}>
        <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '60vw',
            height: '60vw',
            background: 'linear-gradient(180deg, rgba(108, 99, 255, 0.2) 0%, rgba(0, 242, 255, 0.1) 100%)',
            borderRadius: '50%',
            filter: 'blur(80px)',
            animation: 'pulse 4s infinite alternate'
        }} />
        <style>{`
      @keyframes pulse {
        0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.5; }
        100% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.8; }
      }
    `}</style>
    </div>
);

const SplineScene = ({ sceneUrl, className }) => {
    const [loading, setLoading] = useState(true);

    return (
        <div className={`spline-wrapper ${className}`} style={{ position: 'relative', width: '100%', height: '100%' }}>
            {loading && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    zIndex: 2
                }}>
                    Loading 3D Experience...
                </div>
            )}
            <ErrorBoundary fallback={<FallbackView />}>
                <Spline
                    scene={sceneUrl}
                    onLoad={() => setLoading(false)}
                />
            </ErrorBoundary>
        </div>
    );
};

export default SplineScene;
