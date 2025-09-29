import FloatingAvatar from './FloatingAvatar';

const avatarImages = [
  { src: "@assets/img1.jpg", alt: "Avatar 1" },
  { src: "@assets/img2.jpg", alt: "Avatar 2" },
  { src: "@assets/img3.jpg", alt: "Avatar 3" },
  { src: "@assets/img4.jpg", alt: "Avatar 4" },
  { src: "@assets/img5.jpg", alt: "Avatar 5" },
  { src: "@assets/img6.jpg", alt: "Avatar 6" },
  { src: "@assets/img7.jpg", alt: "Avatar 7" },
  { src: "@assets/img8.jpg", alt: "Avatar 8" },
  { src: "@assets/img9.jpg", alt: "Avatar 9" },
  { src: "@assets/img10.jpg", alt: "Avatar 10" },
];

export default function FloatingAvatarsContainer() {
  return (
    <div className="fixed inset-0 overflow-hidden bg-[#f0f0f0] select-none">
      {avatarImages.map((avatar, index) => (
        <FloatingAvatar
          key={index}
          src={avatar.src}
          alt={avatar.alt}
          index={index}
        />
      ))}
      <div className="absolute top-4 left-4 text-gray-600 text-sm font-medium">
        Click on any avatar to interact!
      </div>
    </div>
  );
}