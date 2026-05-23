'use client';

export default function LoadingSpinner() {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#000000',
            zIndex: 9999,
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
            }}>
                <div style={{
                    fontSize: '4rem',
                    fontWeight: 700,
                    color: '#ffffff',
                }}>
                    T
                </div>

                <div style={{
                    width: '200px',
                    height: '3px',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '2px',
                }}>
                    <div style={{
                        width: '30%',
                        height: '100%',
                        backgroundColor: '#ffffff',
                    }} />
                </div>
            </div>
        </div>
    );
}
