import FloatingAvatar from './FloatingAvatar';
import BackgroundMusic from './BackgroundMusic';

const avatars = [
    { 
      src: '/img1.jpg', 
      alt: 'Avatar 1',
      onClick: () => window.open('https://x.com/Hawknad777/status/1970898804372066363?t=J-OZf98BjFRJG1M5wrgCGw&s=19', '_blank')
    },
    { 
      src: '/img2.jpg', 
      alt: 'Avatar 2',
      onClick: () => window.open('https://x.com/Hawknad777/status/1973802177073500532?t=KmIRxxrap8CYnBIUefHwHg&s=19', '_blank')
    },
    { 
      src: '/img3.jpg', 
      alt: 'Avatar 3',
      onClick: () => window.open('https://x.com/Hawknad777/status/1974755187438096799?t=JWBavl1yKSuRSA8eU6Zo9w&s=19', '_blank')
    },
    { 
      src: '/img4.jpg', 
      alt: 'Avatar 4',
      onClick: () => window.open('https://x.com/Hawknad777/status/1974546758652035432?t=8r13lsuDnZbHRPgnAWV5FQ&s=19', '_blank')
    },
    { 
      src: '/img5.jpg', 
      alt: 'Avatar 5',
      onClick: () => window.open('https://x.com/Hawknad777/status/1975238412249768366?t=cprUKSOoXj7y_vZGq8_PMg&s=19', '_blank')
    },
    { 
      src: '/img6.jpg', 
      alt: 'Avatar 6',
      onClick: () => window.open('https://x.com/Hawknad777/status/1973755466347163914?t=HJBykoCgJLZ-vre_mkjFog&s=19', '_blank')
    },
    { 
      src: '/img7.jpg', 
      alt: 'Avatar 7',
      onClick: () => window.open('https://x.com/Hawknad777/status/1971857198482706893?t=sNPLcCbXgpW1yCfHGWSu4g&s=19', '_blank')
    },
    { 
      src: '/img8.jpg', 
      alt: 'Avatar 8',
      onClick: () => window.open('https://x.com/Hawknad777/status/1974749363244319110?t=aRTiwYLdXyyBnYL2Tif5_Q&s=19', '_blank')
    },
    { 
      src: '/img9.jpg', 
      alt: 'Avatar 9',
      onClick: () => window.open('https://x.com/Hawknad777/status/1974554184935760170?t=gulYyd3iX3ika8za--lR3Q&s=19', '_blank')
    },
    { 
      src: '/img10.jpg', 
      alt: 'Avatar 10',
      onClick: () => window.open('https://snake-hawknad.netlify.app/', '_blank')
    },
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

      {/* Background Music */}
      <BackgroundMusic />
    </div>
  );
}