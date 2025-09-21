import React, { useState, useEffect } from 'react';
import { Heart, Calendar, Star, Gift, Camera, MapPin, Sparkles, Lock, User, Eye, EyeOff, Moon, Sun, Music, Zap, Crown, Diamond } from 'lucide-react';


const loveQuotes = [
  "ingat ka po palagi .",
  "I Love You JOVELYN GUINID !!!💜.",
  "GANDA MO PO PALAGI😍.",
  "5/18/23🔥 .",
  "More years to come po.",
  "stay strong po saatin😄",
  "Kamusta Costing?",
  "you are my favorite chapters in my story🥺 ",
];

// Memories feature removed

const favorites = [
  {
    id: 1,
    title: "MY TOP 1 FAVORITE image.png ",
    description: "The moment when we watched our first sunset together, holding hands and dreaming of our future. Your smile was more beautiful than the golden sky.",
    image: "/top10/fav1.jpg",
    date: "Our First Date",
    color: "from-rose-100 to-pink-200"
  },
  {
    id: 2,
    title: "LIVING GIFTS NURSERY",
    description: "Ang cute mo dito mahal para kang dinasaur top 2 ko",
    image: "/top10/fav2.jpg",
    date: "1/28/2025",
    color: "from-purple-100 to-violet-200"
  },
  {
    id: 3,
    title: "UNKNOWN SPECIES",
    description: "minay day ko to yung na mimiss kita",
    image: "/top10/fav3.jpg",
    date: "6/19/2025",
    color: "from-blue-100 to-indigo-200"
  },
  {
    id: 4,
    title: "Camp John Hay",
    description: "One of my favorite date kasama ka,thank you po sa jacket",
    image: "/top10/fav4.jpg",
    date: "3/22/2025",
    color: "from-emerald-100 to-green-200"
  },
  {
    id: 5,
    title: "Samara",
    description: "Unang wallpaper ko na legal sayu",
    image: "/top10/fav5.jpg",
    date: "6/10/23",
    color: "from-amber-100 to-yellow-200"
  },
  {
    id: 6,
    title: "Eco-Park",
    description: "unang byahe na tayo lang dalawa,",
    image: "/top10/fav6.jpg",
    date: "11/4/2024",
    color: "from-indigo-100 to-purple-200"
  },
  {
    id: 7,
    title: "MY DREAM GIRL",
    description: "Minay day ko to nung na mimiss kita hahaha",
    image: "/top10/fav7.jpg",
    date: "1/4/2025",
    color: "from-pink-100 to-rose-200"
  },
  {
    id: 8,
    title: "Panagbubundok kanu hahaha",
    description: "hindi ko alam kung saan yan sinend lang ni anicas",
    image: "/top10/fav8.jpg",
    date: "6/25/2024",
    color: "from-violet-100 to-purple-200"
  },
  {
    id: 9,
    title: "Unknown",
    description: "cute lang",
    image: "/top10/fav9.jpg",
    date: "6/25/2024",
    color: "from-cyan-100 to-blue-200"
  },
  {
    id: 10,
    title: "Ganda pa rin",
    description: "sinend lang to ni larry tapos sinave ko,top 10 kasi may glitters hahaha",
    image: "/top10/fav10.jpg",
    date: "9/30/2023",
    color: "from-rose-100 to-purple-200"
  }
];

function App() {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [hearts, setHearts] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [galleryImages, setGalleryImages] = useState<Array<{id: number, src: string, title: string}>>([]);
  const [activeSection, setActiveSection] = useState('home');
  const [activeAnimation, ] = useState<string | null>(null);
  const [, setAnimationSpeed] = useState(1);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % loveQuotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const createHeart = () => {
      const newHeart = {
        id: Date.now(),
        x: Math.random() * window.innerWidth,
        y: window.innerHeight
      };
      setHearts(prev => [...prev, newHeart]);
      
      setTimeout(() => {
        setHearts(prev => prev.filter(heart => heart.id !== newHeart.id));
      }, 3000);
    };

    const interval = setInterval(createHeart, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'personal' && password === '999178') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    setLoginError('');
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newImage = {
            id: Date.now() + Math.random(),
            src: e.target?.result as string,
            title: file.name
          };
          setGalleryImages(prev => [...prev, newImage]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (id: number) => {
    setGalleryImages(prev => prev.filter(img => img.id !== id));
  };

  

  const addExistingImage = (photoNumber: number) => {
    const photoSrc = `/images/photo${photoNumber}.jpg`;
    const newImage = {
      id: Date.now() + Math.random(),
      src: photoSrc,
      title: `Our Special Memory ${photoNumber}`
    };
    setGalleryImages(prev => [...prev, newImage]);
  };

  

  

  const playVideoFullscreen = (videoNumber: number) => {
    setPlayingVideo(videoNumber);
    const videoElement = document.getElementById(`video-${videoNumber}`) as HTMLVideoElement;
    if (videoElement) {
      videoElement.requestFullscreen();
    }
  };

  // Login Page
  if (!isAuthenticated) {
    return (
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center" 
        style={{ backgroundImage: darkMode ? "url('/background/login-dark.gif')" : "url('/background/login.gif')" }}
      >
        {/* Enhanced Background with Animated Gradient */}
        <div className="fixed inset-0 bg-gradient-to-br from-rose-50/70 via-pink-50/60 to-purple-50/60 z-0" />
        <div className="fixed inset-0 bg-gradient-to-tr from-purple-100/30 via-transparent to-rose-100/30 animate-pulse z-0" />
        
        {/* Floating Particles */}
        <div className="fixed inset-0 z-5">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-rose-300/40 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
        {/* Floating Hearts Animation */}
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="fixed pointer-events-none z-10 animate-bounce"
            style={{
              left: heart.x,
              top: heart.y,
              animation: 'float-up 3s ease-out forwards'
            }}
          >
            <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
          </div>
        ))}

        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-rose-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Heart className="text-rose-500 w-8 h-8 fill-rose-500" />
                  <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-amber-400 animate-pulse" />
                </div>
                <h1 className="text-2xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                  For My Girlfriend
                </h1>
              </div>
            </div>
          </div>
        </header>

        {/* Main Login Content */}
        <main className="flex items-center justify-center min-h-[calc(100vh-80px)] p-6">
          <div 
            className="bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl border-2 border-rose-200 max-w-md w-full relative transform transition-all duration-300 hover:scale-105 hover:shadow-3xl"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {/* Enhanced Decorative Elements */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className={`bg-gradient-to-r from-rose-400 to-purple-400 rounded-full p-3 transition-all duration-300 ${isHovering ? 'scale-110 rotate-12' : ''}`}>
                <Heart className="w-6 h-6 text-white fill-white animate-pulse" />
              </div>
            </div>
            
            {/* Floating Sparkles around the form */}
            <div className="absolute -top-2 -right-2">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            </div>
            <div className="absolute -bottom-2 -left-2">
              <Star className="w-4 h-4 text-purple-400 animate-pulse" />
            </div>
            <div className="absolute top-1/2 -right-3">
              <Diamond className="w-3 h-3 text-pink-400 animate-bounce" />
            </div>

            <div className="text-center mb-8 mt-4">
              <div className="flex justify-center items-center space-x-3 mb-4">
                <Heart className="text-rose-500 w-8 h-8 fill-rose-500" />
                <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" />
                <Heart className="text-rose-500 w-8 h-8 fill-rose-500" />
              </div>
              <h2 className="text-2xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                HELLO JOVELYN😊
              </h2>
              <p className="text-rose-600 mt-2">HAPPY 2ND ANNIVERSARY</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-rose-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-rose-400" />
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-2 border-rose-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors bg-white/80"
                    placeholder="Enter username"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-rose-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-rose-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 border-2 border-rose-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors bg-white/80"
                    placeholder="Enter password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-rose-400 hover:text-rose-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-red-600 text-sm">{loginError}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-500 to-purple-500 text-white py-3 rounded-xl font-medium hover:from-rose-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Log in
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-rose-500">
                9/18/2025 ♥
              </p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-rose-600 to-purple-600 text-white py-8 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Heart className="w-6 h-6 text-rose-200 fill-rose-200" />
              <h5 className="text-lg font-serif font-bold">Happy Anniversary, My Love</h5>
              <Heart className="w-6 h-6 text-rose-200 fill-rose-200" />
            </div>
            <p className="text-rose-100 text-sm">
              Here's to many more years of love, laughter, and beautiful memories together.
            </p>
          </div>
        </footer>
      </div>
    );
  }

  // Main Content (only shown after authentication)
  return (
    <div className={`min-h-screen relative overflow-x-hidden ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 text-black'}`}>
      {/* Floating Hearts Animation */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="fixed pointer-events-none z-10 animate-bounce"
          style={{
            left: heart.x,
            top: heart.y,
            animation: 'float-up 3s ease-out forwards'
          }}
        >
          <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
        </div>
      ))}

      {/* Header */}
      <header className={`bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-rose-200 ${darkMode ? 'bg-gray-800 text-white border-gray-700' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Heart className={`w-8 h-8 fill-rose-500 ${darkMode ? 'text-white' : 'text-rose-500'}`} />
                <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-amber-400 animate-pulse" />
              </div>
              <h1 className="text-2xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              For My Girlfriend
              </h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="nav-button group relative transition-all duration-300 font-medium text-rose-600 hover:text-purple-600 p-2 rounded-full hover:bg-rose-100/50"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 animate-spin" style={{animationDuration: '3s'}} />
                ) : (
                  <Moon className="w-5 h-5 animate-pulse" />
                )}
              </button>
              
              <button 
                onClick={() => setActiveSection('home')} 
                className={`nav-button group relative transition-all duration-300 font-medium ${activeSection === 'home' ? 'text-purple-600 bg-purple-100/50 rounded-lg px-3 py-2' : 'text-rose-600 hover:text-purple-600'}`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <span className="text-lg">🏠</span>
                  <span>Home</span>
                </span>
                <div className="bear-hug-animation absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🐻💕
                </div>
              </button>
              
              <button 
                onClick={() => setActiveSection('gallery')} 
                className={`nav-button group relative transition-all duration-300 font-medium ${activeSection === 'gallery' ? 'text-purple-600 bg-purple-100/50 rounded-lg px-3 py-2' : 'text-rose-600 hover:text-purple-600'}`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <span className="text-lg">🖼️</span>
                  <span>Gallery</span>
                </span>
                <div className="bear-hug-animation absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🐻💕
                </div>
              </button>
              <button 
                onClick={() => setActiveSection('favorites')} 
                className={`nav-button group relative transition-all duration-300 font-medium ${activeSection === 'favorites' ? 'text-purple-600 bg-purple-100/50 rounded-lg px-3 py-2' : 'text-rose-600 hover:text-purple-600'}`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <Crown className="w-4 h-4 text-amber-500" />
                  <span>My Favorites</span>
                </span>
                <div className="bear-hug-animation absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🐻💕
                </div>
              </button>
              <button 
                onClick={() => setActiveSection('message')} 
                className={`nav-button group relative transition-all duration-300 font-medium ${activeSection === 'message' ? 'text-purple-600 bg-purple-100/50 rounded-lg px-3 py-2' : 'text-rose-600 hover:text-purple-600'}`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <span className="text-lg">💌</span>
                  <span>My Message</span>
                </span>
                <div className="bear-hug-animation absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🐻💕
                </div>
              </button>
              <button 
                onClick={() => setActiveSection('future')} 
                className={`nav-button group relative transition-all duration-300 font-medium ${activeSection === 'future' ? 'text-purple-600 bg-purple-100/50 rounded-lg px-3 py-2' : 'text-rose-600 hover:text-purple-600'}`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>My Wish</span>
                </span>
                <div className="bear-hug-animation absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🐻💕
                </div>
              </button>
              <button 
                onClick={() => setActiveSection('animations')} 
                className={`nav-button group relative transition-all duration-300 font-medium ${activeSection === 'animations' ? 'text-purple-600 bg-purple-100/50 rounded-lg px-3 py-2' : 'text-purple-600 hover:text-purple-700'}`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <Zap className="w-4 h-4 text-purple-500 animate-pulse" />
                  <span>Animations</span>
                </span>
                <div className="bear-hug-animation absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  🐻💕
                </div>
              </button>
              <button
                onClick={() => setActiveSection('settings')}
                className={`nav-button group relative transition-all duration-300 font-medium ${activeSection === 'settings' ? 'text-purple-600 bg-purple-100/50 rounded-lg px-3 py-2' : 'text-rose-600 hover:text-purple-600'}`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <span className="text-lg">⚙️</span>
                  <span>Settings</span>
                </span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 pb-24 md:pb-8 pt-6 md:pt-8">

        {/* Home Section */}
        {activeSection === 'home' && (
          <div 
            className="space-y-12 md:space-y-16 min-h-screen bg-cover bg-center" 
          style={{ backgroundImage: darkMode ? "url('/background/home-dark.gif')" : "url('/background/home.gif')" }}
          >
            {/* Enhanced Hero Section */}
            <section className="relative py-16 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Floating decorative elements */}
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br from-rose-200 to-pink-300 rounded-full opacity-60 animate-bounce" style={{animationDelay: '0s', animationDuration: '3s'}}></div>
          <div className="absolute -top-5 -right-15 w-16 h-16 bg-gradient-to-br from-purple-200 to-violet-300 rounded-full opacity-50 animate-bounce" style={{animationDelay: '1s', animationDuration: '4s'}}></div>
          <div className="absolute top-20 -left-20 w-12 h-12 bg-gradient-to-br from-amber-200 to-yellow-300 rounded-full opacity-40 animate-bounce" style={{animationDelay: '2s', animationDuration: '5s'}}></div>
          
          <div className="mb-8 relative">
            <div className="flex justify-center items-center space-x-4 mb-6 relative">
              <div className="relative">
                <Heart className="w-12 h-12 text-rose-500 fill-rose-500 animate-pulse" />
                <div className="absolute -inset-2 bg-rose-200/30 rounded-full animate-ping"></div>
              </div>
              <div className="relative">
                <Calendar className="w-12 h-12 text-purple-500 animate-bounce" />
                <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-amber-400 animate-spin" />
              </div>
              <div className="relative">
                <Heart className="w-12 h-12 text-rose-500 fill-rose-500 animate-pulse" />
                <div className="absolute -inset-2 bg-rose-200/30 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold bg-gradient-to-r from-rose-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 leading-tight transform hover:scale-105 transition-transform duration-300">
            Happy Anniversary
            <span className="block text-2xl md:text-4xl mt-2 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">My Beautiful Love</span>
          </h2>
          <p className="text-base md:text-xl text-rose-800 mb-8 max-w-2xl mx-auto leading-relaxed transform hover:scale-105 transition-transform duration-300">
            Celebrating another year of love, laughter, and countless beautiful moments together.
            You make every day feel like a fairytale. ✨
          </p>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 max-w-2xl mx-auto shadow-2xl border-2 border-rose-200 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <div className="bg-gradient-to-r from-rose-400 to-purple-400 rounded-full p-2">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-lg text-rose-800 italic font-medium transition-opacity duration-1000 mt-4">
              "{loveQuotes[currentQuote]}"
            </p>
              </div>
            </div>
          </section>

          {/* Anniversary Stats */}
          <section className="py-12 md:py-16 bg-white/60 rounded-2xl">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="text-center bg-gradient-to-br from-rose-100 to-pink-200 rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-rose-700 mb-2">730+</div>
              <div className="text-rose-600 font-medium">Days of Love</div>
            </div>
            <div className="text-center bg-gradient-to-br from-purple-100 to-violet-200 rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-purple-700 mb-2">∞</div>
              <div className="text-purple-600 font-medium">Smiles Shared</div>
            </div>
            <div className="text-center bg-gradient-to-br from-pink-100 to-rose-200 rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-pink-700 mb-2">100%</div>
              <div className="text-pink-600 font-medium">Genuine Love</div>
            </div>
            <div className="text-center bg-gradient-to-br from-amber-100 to-yellow-200 rounded-2xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-amber-700 mb-2">Pure</div>
              <div className="text-amber-600 font-medium">Intention</div>
            </div>
          </div>
        </div>
          </section>
          </div>
        )}

        

        {/* Gallery Section */}
        {activeSection === 'gallery' && (
          <section className="relative min-h-screen w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-cover bg-center bg-no-repeat pt-24 md:pt-28 pb-20 md:pb-16" style={{ backgroundImage: "url('/background/gallery.gif')" }}>
        <div className="absolute inset-0 bg-black/30 pointer-events-none z-0"></div>
        <div className={`relative z-10 max-w-6xl mx-auto ${darkMode ? 'bg-gray-900/60 text-gray-100' : 'bg-white/70 text-gray-900'} backdrop-blur-md rounded-2xl p-4 md:p-8`}>
          <div className="text-center mb-10 md:mb-16">
            <Gift className="w-12 h-12 text-rose-500 mx-auto mb-4" />
            <h3 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
              My Favorite Moments Together 
            </h3>
            <p className="text-base md:text-xl text-rose-700 max-w-3xl mx-auto mb-8">
              the collections.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[1, 2, 3, 4, 5, 6].map((photoNum) => (
                <button
                  key={photoNum}
                  onClick={() => addExistingImage(photoNum)}
                  className="bg-gradient-to-r from-rose-500 to-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:from-rose-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
                >
                  <Camera className="w-4 h-4" />
                  <span>Photo {photoNum}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image) => (
              <div key={image.id} className="relative group">
                <div className="bg-gradient-to-br from-rose-200 to-purple-200 rounded-2xl aspect-square overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50">
                  <img 
                    src={image.src} 
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <button
                  onClick={() => removeImage(image.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                >
                  ×
                </button>
              </div>
            ))}
            {[1, 2, 3, 4, 5, 6].slice(galleryImages.length).map((item) => (
              <div key={item} className="relative group">
                <label htmlFor={`image-upload-${item}`} className="cursor-pointer">
                  <div className="bg-gradient-to-br from-rose-200 to-purple-200 rounded-2xl aspect-square flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50">
                    <div className="text-center">
                      <Camera className="w-16 h-16 text-rose-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <p className="text-rose-700 font-medium">Add Photo #{item}</p>
                      <p className="text-rose-500 text-sm mt-2">Click to upload</p>
                    </div>
                  </div>
                </label>
                <input
                  id={`image-upload-${item}`}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Memories Section */}
        <section className="py-12 md:py-16 mt-12 md:mt-16">
        <div className="max-w-6xl mx-auto px-4 md:px-0">
          <div className="text-center mb-10 md:mb-16">
            <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/>
              </svg>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Our Video Memories
            </h3>
            <p className="text-base md:text-xl text-rose-700 max-w-3xl mx-auto">
              Capture the moments that move us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Video 1 */}
            <div className="relative group cursor-pointer" onClick={() => playVideoFullscreen(1)}>
              <div className="bg-gradient-to-br from-rose-200 to-purple-200 rounded-2xl aspect-video overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50">
                <video 
                  id="video-1"
                  src="/videos/video1.mp4" 
                  controls={playingVideo === 1}
                  autoPlay={playingVideo === 1}
                  className="w-full h-full object-cover"
                  preload="metadata"
                  onClick={(e) => e.stopPropagation()}
                />
                {playingVideo !== 1 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <svg className="w-8 h-8 text-rose-600 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 5v10l8-5-8-5z"/>
                      </svg>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-sm font-medium">
                Memory Video 1
              </div>
            </div>

            {/* Video 2 */}
            <div className="relative group cursor-pointer" onClick={() => playVideoFullscreen(2)}>
              <div className="bg-gradient-to-br from-rose-200 to-purple-200 rounded-2xl aspect-video overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50">
                <video 
                  id="video-2"
                  src="/videos/video2.mp4" 
                  controls={playingVideo === 2}
                  autoPlay={playingVideo === 2}
                  className="w-full h-full object-cover"
                  preload="metadata"
                  onClick={(e) => e.stopPropagation()}
                />
                {playingVideo !== 2 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <svg className="w-8 h-8 text-rose-600 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 5v10l8-5-8-5z"/>
                      </svg>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-sm font-medium">
                Memory Video 2
              </div>
            </div>

            {/* Video 3 */}
            <div className="relative group cursor-pointer" onClick={() => playVideoFullscreen(3)}>
              <div className="bg-gradient-to-br from-rose-200 to-purple-200 rounded-2xl aspect-video overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50">
                <video 
                  id="video-3"
                  src="/videos/video3.mp4" 
                  controls={playingVideo === 3}
                  autoPlay={playingVideo === 3}
                  className="w-full h-full object-cover"
                  preload="metadata"
                  onClick={(e) => e.stopPropagation()}
                />
                {playingVideo !== 3 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <svg className="w-8 h-8 text-rose-600 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 5v10l8-5-8-5z"/>
                      </svg>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-sm font-medium">
                Memory Video 3
              </div>
            </div>
          </div>
        </div>
        </section>
          </section>
        )}

        {/* My Favorites Section */}
        {activeSection === 'favorites' && (
          <section 
            className="relative min-h-screen w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-cover bg-center bg-no-repeat pt-24 md:pt-28 pb-20 md:pb-16"
            style={{ backgroundImage: "url('/background/may favorites.gif')" }}
          >
        <div className="absolute inset-0 bg-black/30 pointer-events-none z-0"></div>
        <div className={`relative z-10 max-w-6xl mx-auto ${darkMode ? 'bg-gray-900/60 text-gray-100' : 'bg-white/70 text-gray-900'} backdrop-blur-md rounded-2xl p-4 md:p-8`}>
          <div className="text-center mb-10 md:mb-16">
            <Heart className="w-12 h-12 text-rose-500 mx-auto mb-4 fill-rose-500" />
            <h3 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
              My Top 10 Favorite Photos of U
            </h3>
            <p className="text-base md:text-xl text-rose-700 max-w-3xl mx-auto">
              These are the moments that make my heart skip a beat, the memories that I cherish most.
            </p>
          </div>

          <div className="space-y-12">
            {/* Special #1 Photo - Larger and More Prominent */}
            <div className="group">
              <div className="bg-gradient-to-br from-rose-100 to-pink-200 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 border-4 border-rose-300 relative">
                {/* Special Badge for #1 */}
                <div className="absolute top-6 right-6 z-10">
                  <div className="bg-gradient-to-r from-rose-500 to-purple-500 rounded-full p-4 shadow-lg">
                    <div className="text-white text-center">
                      <div className="text-2xl font-bold">#1</div>
                      <div className="text-xs">FAVORITE</div>
                    </div>
                  </div>
                </div>
                
                {/* Sparkle Effects */}
                <div className="absolute top-4 left-4 z-10">
                  <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
                </div>
                <div className="absolute top-8 right-20 z-10">
                  <Star className="w-6 h-6 text-amber-300 animate-spin" style={{animationDuration: '3s'}} />
                </div>
                
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src="/top10/fav1.jpg" 
                    alt="MY TOP 1 FAVORITE🥰"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-500/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-4 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-0 mb-4">
                    <h4 className="text-2xl md:text-3xl font-serif font-bold text-rose-800">MY TOP 1 FAVORITE🥰</h4>
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg inline-block w-max">
                      <span className="text-rose-600 font-bold text-base md:text-lg">CROWN JEWEL</span>
                    </div>
                  </div>
                  <p className="text-rose-600 text-base md:text-lg mb-4 font-medium">"No explanation ang ganda mo dito mahal 😍"</p>
                  <p className="text-rose-700 leading-relaxed text-base md:text-lg">2/1/2023</p>
                </div>
              </div>
            </div>

            {/* Rest of the photos in grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {favorites.slice(1).map((favorite) => (
                <div key={favorite.id} className="group">
                  <div className={`bg-gradient-to-br ${favorite.color} rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50`}>
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={favorite.image} 
                        alt={favorite.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xl font-serif font-bold text-rose-800">{favorite.title}</h4>
                        <div className="bg-white/80 rounded-full px-3 py-1">
                          <span className="text-rose-600 text-sm font-medium">#{favorite.id}</span>
                        </div>
                      </div>
                      <p className="text-rose-600 text-sm mb-3 font-medium">{favorite.date}</p>
                      <p className="text-rose-700 leading-relaxed">{favorite.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
          </section>
        )}

        {/* Personal Message Section */}
        {activeSection === 'message' && (
          <section 
            className="relative min-h-screen w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-cover bg-center bg-no-repeat pt-24 md:pt-28 pb-20 md:pb-16"
            style={{ backgroundImage: "url('/background/my messages.gif')" }}
          >
        <div className="absolute inset-0 bg-black/30 pointer-events-none z-0"></div>
        <div className={`relative z-10 max-w-4xl mx-auto text-center ${darkMode ? 'bg-gray-900/60 text-gray-100' : 'bg-white/70 text-gray-900'} backdrop-blur-md rounded-3xl p-4 md:p-8`}>
          <Sparkles className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h3 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-6 md:mb-8">
            A Message
          </h3>
          
          <div className="bg-gradient-to-br from-white/90 to-rose-50/90 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border-2 border-rose-200 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-gradient-to-r from-rose-400 to-purple-400 rounded-full p-3">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
            </div>
            <p className="text-base md:text-xl text-rose-800 leading-relaxed mb-6 mt-4">
            Happy 2 and 4 monthsarry saatin mahal,thank u sa 2yrs na kasama ka pahahalagahan ko palagi ang mga alaala na kasama ka ilove u mahal🥹💜.
            </p>
            <p className="text-base md:text-lg text-rose-700 leading-relaxed mb-6">
            Wish ko lang sana na tumagal pa tayo at marami pa tyo matutunan sa relationship natin, at alagaan mo sarili mo nan dito lang ako palagi mahal bilang kaibigan at boyfriend mo susuportahan po kita sa mga gusto mo i love u mahal hindi ko na pahahabaen kasi para saakin perfect ka na.😍🥹💜
            </p>
            <p className="text-2xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              JOHN REY ♥
            </p>
          </div>
        </div>
          </section>
        )}

        {/* Future Plans Section */}
        {activeSection === 'future' && (
          <section 
            className="relative min-h-screen w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-cover bg-center bg-no-repeat pt-24 md:pt-28 pb-20 md:pb-16"
            style={{ backgroundImage: "url('/background/our future.gif')" }}
          >
        <div className="absolute inset-0 bg-black/30 pointer-events-none z-0"></div>
        <div className={`relative z-10 max-w-4xl mx-auto ${darkMode ? 'bg-gray-900/60 text-gray-100' : 'bg-white/70 text-gray-900'} backdrop-blur-md rounded-2xl p-4 md:p-8`}>
          <div className="text-center mb-10 md:mb-16">
            <Star className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
              My Wish 
            </h3>
            <p className="text-base md:text-xl text-rose-700">
              Looking forward to all the adventures, dreams, and love that await us.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-gradient-to-br from-rose-100 to-pink-200 rounded-2xl p-6 md:p-8 shadow-lg border border-white/50">
              <MapPin className="w-10 h-10 text-rose-600 mb-4" />
              <h4 className="text-xl font-serif font-bold text-rose-800 mb-3">Adventures Await</h4>
              <p className="text-rose-700">
                New places to explore, new experiences to share, and new memories to create together.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-violet-200 rounded-2xl p-6 md:p-8 shadow-lg border border-white/50">
              <Heart className="w-10 h-10 text-purple-600 mb-4 fill-purple-600" />
              <h4 className="text-xl font-serif font-bold text-purple-800 mb-3">Growing Love</h4>
              <p className="text-purple-700">
                Our love grows stronger with each passing day, deeper with every shared moment.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-100 to-yellow-200 rounded-2xl p-6 md:p-8 shadow-lg border border-white/50">
              <Gift className="w-10 h-10 text-amber-600 mb-4" />
              <h4 className="text-xl font-serif font-bold text-amber-800 mb-3">Dreams Come True</h4>
              <p className="text-amber-700">
                Together, we'll make all our dreams come true, one beautiful day at a time.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-100 to-green-200 rounded-2xl p-6 md:p-8 shadow-lg border border-white/50">
              <Sparkles className="w-10 h-10 text-emerald-600 mb-4" />
              <h4 className="text-xl font-serif font-bold text-emerald-800 mb-3">Forever & Always</h4>
              <p className="text-emerald-700">
                This is just the beginning of our beautiful forever together.
              </p>
            </div>
          </div>
        </div>
          </section>
        )}

      {/* Animations Section */}
      {activeSection === 'animations' && (
        <section 
          className="py-12 md:py-16 min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl bg-cover bg-center" 
          style={{ backgroundImage: darkMode ? "url('/background/animations-dark.gif')" : "url('/background/animations.gif')" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 md:mb-16">
              <Sparkles className="w-12 h-12 text-purple-600 mx-auto mb-4 animate-pulse" />
              <h3 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                Cute Love Animations
              </h3>
              <p className="text-base md:text-xl text-purple-700 max-w-3xl mx-auto mb-8">
                Here's some cute animation that made from HTML AND CSS ✨
              </p>
            </div>

            {/* Animation Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
              <div className="animation-card group bg-gradient-to-br from-rose-100 to-pink-200 rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <img src="/Animation/BEARHEARTS.gif" alt="Bear Hearts" className="w-full h-48 object-contain rounded-xl" />
                <h4 className="text-xl font-serif font-bold text-rose-800 mt-4 mb-2 text-center">Bear Hearts</h4>
              </div>
              <div className="animation-card group bg-gradient-to-br from-purple-100 to-violet-200 rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <img src="/Animation/CUTECAT.gif" alt="Cute Cat" className="w-full h-48 object-contain rounded-xl" />
                <h4 className="text-xl font-serif font-bold text-purple-800 mt-4 mb-2 text-center">Cute Cat</h4>
              </div>
              <div className="animation-card group bg-gradient-to-br from-amber-100 to-yellow-200 rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <img src="/Animation/Long Distance Love GIF by Castaways.gif" alt="Long Distance Love" className="w-full h-48 object-contain rounded-xl" />
                <h4 className="text-xl font-serif font-bold text-amber-800 mt-4 mb-2 text-center">Long Distance Love</h4>
              </div>
              <div className="animation-card group bg-gradient-to-br from-pink-100 to-rose-200 rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <img src="/Animation/Lunar New Year Apple Sticker.gif" alt="Lunar New Year" className="w-full h-48 object-contain rounded-xl" />
                <h4 className="text-xl font-serif font-bold text-pink-800 mt-4 mb-2 text-center">Lunar New Year</h4>
              </div>
              <div className="animation-card group bg-gradient-to-br from-indigo-100 to-purple-200 rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <img src="/Animation/Night Love GIF.gif" alt="Night Love" className="w-full h-48 object-contain rounded-xl" />
                <h4 className="text-xl font-serif font-bold text-indigo-800 mt-4 mb-2 text-center">Night Love</h4>
              </div>
              <div className="animation-card group bg-gradient-to-br from-cyan-100 to-blue-200 rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50">
                <img 
                  src="/Animation/9.18.2025.gif" 
                  alt="9.18.2025 Animation" 
                  className="w-full h-48 object-contain rounded-xl" 
                />
                <h4 className="text-xl font-serif font-bold text-cyan-800 mt-4 mb-2 text-center">9.18.2025</h4>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Settings Section */}
      {activeSection === 'settings' && (
        <section 
          className={`relative min-h-screen w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-cover bg-center bg-no-repeat pt-24 md:pt-28 pb-24 md:pb-16 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}
          style={{ backgroundImage: "url('/background/settings.gif')" }}
        >
          <div className="absolute inset-0 bg-black/30 pointer-events-none z-0"></div>
          <div className={`relative z-10 max-w-4xl mx-auto ${darkMode ? 'bg-gray-900/60 text-gray-100' : 'bg-white/70 text-gray-900'} backdrop-blur-md rounded-2xl p-4 md:p-8`}>
            <h3 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-6 md:mb-8 text-center">
              Settings
            </h3>

            {/* Logout Button */}
            <div className="mb-6 text-center">
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-rose-500 to-purple-500 text-white py-3 px-6 rounded-xl font-medium hover:from-rose-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Logout
              </button>
            </div>

          {/* Dark Mode Toggle */}
          <div className="mb-6 flex items-center justify-center space-x-4">
            <label htmlFor="darkModeToggle" className="text-lg font-medium">
              Dark Mode
            </label>
            <input
              id="darkModeToggle"
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              className="w-6 h-6 rounded cursor-pointer"
            />
          </div>

          {/* About + Contact Grid */}
          <div className="grid md:grid-cols-2 gap-8 items-start text-left">
            {/* About Us Section */}
            <div>
              <h4 className="text-2xl font-semibold mb-2">About Us</h4>
              <p className={`${darkMode ? 'text-rose-300' : 'text-rose-700'} mb-1`}>Website created by: John Rey Dabaras</p>
              <p className={`${darkMode ? 'text-rose-300' : 'text-rose-700'}`}>Designer: John Rey Dabaras</p>
              <p className={`${darkMode ? 'text-rose-400' : 'text-rose-600'}`}>Release Date: 9/18/2025</p>
            </div>

            {/* Contact Us Message Input */}
            <div>
              <h4 className="text-2xl font-semibold mb-4">Contact Us</h4>
              <form onSubmit={(e) => {
                e.preventDefault();
                alert('Message sent! Thank you for reaching out.');
              }}>
                <textarea
                  placeholder="Write your message here..."
                  className={`w-full p-4 rounded-xl border-2 focus:outline-none resize-y mb-4 min-h-[160px] ${darkMode ? 'bg-gray-900/60 text-gray-100 placeholder:text-gray-400 border-gray-700 focus:border-rose-400' : 'border-rose-200 focus:border-rose-400 bg-white/90 text-gray-900'}`}
                  rows={5}
                  required
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-rose-500 to-purple-500 text-white py-3 px-6 rounded-xl font-medium hover:from-rose-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        </section>
      )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className={`md:hidden fixed bottom-0 inset-x-0 z-50 ${darkMode ? 'bg-gray-800/90 text-gray-100' : 'bg-white/90 text-gray-900'} backdrop-blur-md border-t ${darkMode ? 'border-gray-700' : 'border-rose-200'}`} style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-6 gap-1 py-2 text-xs">
            <button onClick={() => setActiveSection('home')} className={`flex flex-col items-center py-2 ${activeSection === 'home' ? 'text-purple-600' : 'text-rose-600'}`}>
              <span className="text-lg">🏠</span>
              <span>Home</span>
            </button>
            <button onClick={() => setActiveSection('gallery')} className={`flex flex-col items-center py-2 ${activeSection === 'gallery' ? 'text-purple-600' : 'text-rose-600'}`}>
              <span className="text-lg">🖼️</span>
              <span>Gallery</span>
            </button>
            <button onClick={() => setActiveSection('favorites')} className={`flex flex-col items-center py-2 ${activeSection === 'favorites' ? 'text-purple-600' : 'text-rose-600'}`}>
              <Crown className="w-4 h-4" />
              <span>Favs</span>
            </button>
            <button onClick={() => setActiveSection('message')} className={`flex flex-col items-center py-2 ${activeSection === 'message' ? 'text-purple-600' : 'text-rose-600'}`}>
              <span className="text-lg">💌</span>
              <span>Message</span>
            </button>
            <button onClick={() => setActiveSection('animations')} className={`flex flex-col items-center py-2 ${activeSection === 'animations' ? 'text-purple-600' : 'text-rose-600'}`}>
              <Zap className="w-4 h-4" />
              <span>Anim</span>
            </button>
            <button onClick={() => setActiveSection('settings')} className={`flex flex-col items-center py-2 ${activeSection === 'settings' ? 'text-purple-600' : 'text-rose-600'}`}>
              <span className="text-lg">⚙️</span>
              <span>Settings</span>
            </button>
          </div>
          <div className="flex justify-center pb-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`rounded-full px-3 py-1 text-xs ${darkMode ? 'bg-gray-700 text-gray-100' : 'bg-rose-100 text-rose-700'}`}
            >
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      </nav>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-rose-600 to-purple-600 text-white py-16 md:py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Heart className="w-8 h-8 text-rose-200 fill-rose-200" />
            <h5 className="text-2xl font-serif font-bold">Happy Anniversary, Love</h5>
            <Heart className="w-8 h-8 text-rose-200 fill-rose-200" />
          </div>
          <p className="text-rose-100 mb-6 text-lg">
            The Design Is Very Human.
          </p>
          <div className="border-t border-rose-400 pt-6">
            <p className="text-rose-200 text-sm">
              All right reserved @2025
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes bear-hug {
          0% {
            transform: scale(0.8) rotate(-5deg);
            opacity: 0;
          }
          25% {
            transform: scale(1.1) rotate(5deg);
            opacity: 1;
          }
          50% {
            transform: scale(1.2) rotate(-3deg);
            opacity: 1;
          }
          75% {
            transform: scale(1.1) rotate(3deg);
            opacity: 1;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        @keyframes bear-bounce {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-3px) scale(1.05);
          }
        }

        @keyframes heart-beat {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }

        .bear-hug-animation {
          animation: bear-hug 0.6s ease-in-out;
          font-size: 1.2rem;
          pointer-events: none;
        }

        .nav-button:hover .bear-hug-animation {
          animation: bear-hug 0.8s ease-in-out;
        }

        .nav-button:hover .bear-hug-animation::after {
          content: '💕';
          animation: heart-beat 0.5s ease-in-out infinite;
          margin-left: 2px;
        }

        .nav-button {
          position: relative;
          padding: 6px 12px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .nav-button:hover {
          background: linear-gradient(135deg, rgba(251, 113, 133, 0.1), rgba(147, 51, 234, 0.1));
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(251, 113, 133, 0.2);
        }

        .nav-button:active {
          transform: translateY(0);
          box-shadow: 0 1px 4px rgba(251, 113, 133, 0.3);
        }

        /* Animation Styles */
        .animation-card {
          transition: all 0.3s ease;
        }

        .animation-demo {
          position: relative;
          border: 2px dashed rgba(147, 51, 234, 0.3);
        }

        /* Floating Hearts Animation */
        .floating-hearts.active .floating-heart {
          animation: float-hearts 2s ease-in-out infinite;
        }

        @keyframes float-hearts {
          0% {
            transform: translateY(100px) scale(0.5);
            opacity: 0;
          }
          50% {
            transform: translateY(50px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-20px) scale(0.8);
            opacity: 0;
          }
        }

        .floating-heart {
          position: absolute;
          font-size: 1.5rem;
          left: 50%;
          transform: translateX(-50%);
          bottom: 0;
          opacity: 0;
        }

        /* Dancing Bears Animation */
        .dancing-bears.active .dancing-bear {
          animation: dance-bears 1.5s ease-in-out infinite;
        }

        @keyframes dance-bears {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(-5deg);
          }
          50% {
            transform: translateY(-5px) rotate(5deg);
          }
          75% {
            transform: translateY(-15px) rotate(-3deg);
          }
        }

        .dancing-bear {
          display: inline-block;
          font-size: 2rem;
          margin: 0 5px;
          animation-delay: calc(var(--i) * 0.2s);
        }

        .dancing-bear:nth-child(1) { --i: 0; }
        .dancing-bear:nth-child(2) { --i: 1; }
        .dancing-bear:nth-child(3) { --i: 2; }

        /* Sparkling Stars Animation */
        .sparkling-stars.active .sparkling-star {
          animation: sparkle-stars 2.5s ease-in-out infinite;
        }

        @keyframes sparkle-stars {
          0%, 100% {
            transform: scale(0.5) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 1;
          }
        }

        .sparkling-star {
          position: absolute;
          font-size: 1.2rem;
          opacity: 0;
        }

        .sparkling-star:nth-child(1) { top: 20%; left: 10%; }
        .sparkling-star:nth-child(2) { top: 30%; right: 15%; }
        .sparkling-star:nth-child(3) { top: 60%; left: 20%; }
        .sparkling-star:nth-child(4) { top: 70%; right: 25%; }
        .sparkling-star:nth-child(5) { top: 40%; left: 50%; }
        .sparkling-star:nth-child(6) { top: 80%; left: 60%; }
        .sparkling-star:nth-child(7) { top: 15%; left: 70%; }
        .sparkling-star:nth-child(8) { top: 50%; right: 10%; }

        /* Love Letters Animation */
        .love-letters.active .love-letter {
          animation: fly-letters 3s ease-in-out infinite;
        }

        @keyframes fly-letters {
          0% {
            transform: translateX(-50px) translateY(100px) rotate(-10deg);
            opacity: 0;
          }
          25% {
            transform: translateX(0) translateY(50px) rotate(0deg);
            opacity: 1;
          }
          75% {
            transform: translateX(50px) translateY(20px) rotate(10deg);
            opacity: 1;
          }
          100% {
            transform: translateX(100px) translateY(-20px) rotate(20deg);
            opacity: 0;
          }
        }

        .love-letter {
          position: absolute;
          font-size: 1.8rem;
          bottom: 0;
          left: 50%;
          opacity: 0;
        }

        /* Rainbow Kisses Animation */
        .rainbow-kisses.active .rainbow-kiss {
          animation: rainbow-kiss 2.2s ease-in-out infinite;
        }

        @keyframes rainbow-kiss {
          0% {
            transform: translateY(100px) scale(0.3) rotate(0deg);
            opacity: 0;
            filter: hue-rotate(0deg);
          }
          25% {
            transform: translateY(60px) scale(0.8) rotate(90deg);
            opacity: 0.8;
            filter: hue-rotate(90deg);
          }
          50% {
            transform: translateY(20px) scale(1.2) rotate(180deg);
            opacity: 1;
            filter: hue-rotate(180deg);
          }
          75% {
            transform: translateY(-10px) scale(1) rotate(270deg);
            opacity: 0.8;
            filter: hue-rotate(270deg);
          }
          100% {
            transform: translateY(-40px) scale(0.5) rotate(360deg);
            opacity: 0;
            filter: hue-rotate(360deg);
          }
        }

        .rainbow-kiss {
          position: absolute;
          font-size: 1.5rem;
          left: 50%;
          transform: translateX(-50%);
          bottom: 0;
          opacity: 0;
        }

        .rainbow-kiss:nth-child(1) { left: 20%; }
        .rainbow-kiss:nth-child(2) { left: 35%; }
        .rainbow-kiss:nth-child(3) { left: 50%; }
        .rainbow-kiss:nth-child(4) { left: 65%; }
        .rainbow-kiss:nth-child(5) { left: 80%; }
      `}</style>
    </div>
  );
}

export default App;