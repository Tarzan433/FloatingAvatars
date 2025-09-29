import FloatingAvatar from './FloatingAvatar';

const avatarImages = [
  { src: "/img1.jpg", alt: "Avatar 1" },
  { src: "/img2.jpg", alt: "Avatar 2" },
  { src: "/img3.jpg", alt: "Avatar 3" },
  { src: "/img4.jpg", alt: "Avatar 4" },
  { src: "/img5.jpg", alt: "Avatar 5" },
  { src: "/img6.jpg", alt: "Avatar 6" },
  { src: "/img7.jpg", alt: "Avatar 7" },
  { src: "/img8.jpg", alt: "Avatar 8" },
  { src: "/img9.jpg", alt: "Avatar 9" },
  { src: "/img10.jpg", alt: "Avatar 10" },
];

export default function FloatingAvatarsContainer() {
  return (
    <div className="fixed inset-0 overflow-hidden select-none bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      ></div>
      
      {/* Floating avatars */}
      {avatarImages.map((avatar, index) => (
        <FloatingAvatar
          key={index}
          src={avatar.src}
          alt={avatar.alt}
          index={index}
        />
      ))}
      
      {/* Instruction text with better styling */}
      <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-lg px-3 py-2 text-gray-700 text-sm font-medium shadow-lg border border-white/50">
        Click on any avatar to interact!
      </div>
    </div>
  );
}