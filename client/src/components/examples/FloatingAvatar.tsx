import FloatingAvatar from '../FloatingAvatar';

export default function FloatingAvatarExample() {
  return (
    <div className="relative w-full h-96 bg-gray-100 overflow-hidden">
      <FloatingAvatar 
        src="@assets/img1.jpg" 
        alt="Avatar 1" 
        index={0} 
      />
    </div>
  );
}