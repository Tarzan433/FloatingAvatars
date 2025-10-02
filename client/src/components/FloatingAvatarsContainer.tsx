import FloatingAvatar from './FloatingAvatar';

const avatars = [
    { src: '/img1.jpg', alt: 'Avatar 1' },
    { src: '/img2.jpg', alt: 'Avatar 2' },
    { src: '/img3.jpg', alt: 'Avatar 3' },
    { src: '/img4.jpg', alt: 'Avatar 4' },
    { 
      src: '/img5.jpg', 
      alt: 'Avatar 5',
      onClick: () => window.open('https://x.com/Hawknad777/status/1973735837881008129?t=wc1Qln21nTB_XHRXIPEM9w&s=19', '_blank')
    },
    { 
      src: '/img6.jpg', 
      alt: 'Avatar 6',
      onClick: () => window.open('https://x.com/Hawknad777/status/1973755466347163914?t=HJBykoCgJLZ-vre_mkjFog&s=19', '_blank')
    },
    { src: '/img7.jpg', alt: 'Avatar 7' },
    { src: '/img8.jpg', alt: 'Avatar 8' },
    { src: '/img9.jpg', alt: 'Avatar 9' },
    { src: '/img10.jpg', alt: 'Avatar 10' },
  ];

export default function FloatingAvatarsContainer() {
  return (
    <div className="fixed inset-0 overflow-hidden select-none">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/background.jpg)'
        }}
      ></div>

      {/* Dark overlay for better avatar visibility */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Floating avatars */}
      {avatars.map((avatar, index) => (
        <FloatingAvatar
          key={index}
          src={avatar.src}
          alt={avatar.alt}
          index={index}
          onClick={avatar.onClick}
        />
      ))}

      {/* Instruction text with better styling */}
      <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-2 text-gray-700 text-sm font-medium shadow-lg border border-white/50">
        Click on any avatar to interact!
      </div>
    </div>
  );
}