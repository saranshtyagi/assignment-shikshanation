import Image from 'next/image';

const Navbar = () => (
  <nav className="w-full flex items-center justify-between bg-white py-3 px-6 pl-51">
    <div className="flex items-center">
      <Image
        src="/jeet-sarthi-logo.svg"
        alt="Jeet Sarthi Logo"
        height={80}          
        width={100}
        className="h-22 w-auto" 
        priority
      />
    </div>

    <div className="flex flex-col items-center pr-49">
      <span className="text-black-900 text-xs mb-1 pl-15 font-semibold tracking-wider">Powered By</span>
      <Image
        src="/shiksha-nation-logo.png"
        alt="Shiksha Nation Logo"
        height={60}           
        width={100}
        className="h-10 w-auto" 
        priority
      />
    </div>
  </nav>
);

export default Navbar;
