<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CatchFake | AI Counterfeit Enforcement</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.globe.min.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body class="bg-black text-gray-100 font-sans">
    <custom-navbar></custom-navbar>
    
    <main class="relative overflow-hidden">
        <!-- Hero Section with Vanta.js Globe -->
        <section id="hero" class="relative h-screen flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-black/80 z-10"></div>
            <div class="container mx-auto px-6 relative z-20">
                <div class="max-w-4xl mx-auto text-center">
                    <h1 class="text-5xl md:text-7xl font-bold mb-6 text-blue-400 tracking-tight">
                        We don't just delete fakes.<br>
                        We shut the factory down.
                    </h1>
                    <p class="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Built by investigative journalists and intelligence analysts, CatchFake uses AI to expose supply chains, verify evidence, and help law enforcement end counterfeit production entirely.
                    </p>
                    <a href="#mission" class="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-medium transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/20">
                        Join the Anti-Counterfeit Frontline
                    </a>
                </div>
            </div>
        </section>

        <!-- Mission Section -->
        <section id="mission" class="py-24 bg-gradient-to-b from-black to-gray-900">
            <div class="container mx-auto px-6">
                <div class="max-w-4xl mx-auto">
                    <h2 class="text-3xl md:text-4xl font-bold mb-12 text-blue-400 tracking-tight border-l-4 border-blue-500 pl-4">From Journalism to Intelligence</h2>
                    <div class="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p class="text-gray-300 mb-8 text-lg leading-relaxed">
                                CatchFake was born from field investigations — not from boardrooms. In Cambodia, one illegal factory vanished after months of tracing counterfeit shipments and exposing the network behind them. 
                            </p>
                            <p class="text-gray-300 mb-8 text-lg leading-relaxed">
                                That success became our blueprint: evidence, verification, enforcement — and shutdown.
                            </p>
                            <div class="flex items-center space-x-4">
                                <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                    <i data-feather="eye"></i>
                                </div>
                                <p class="text-gray-400">Former BBC investigative journalist founder</p>
                            </div>
                        </div>
                        <div class="border border-gray-800 rounded-lg overflow-hidden shadow-xl">
                            <img src="http://static.photos/technology/1024x576/42" alt="CatchFake AI Analysis" class="w-full h-auto">
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Process Section -->
        <section class="py-24 bg-gray-900">
            <div class="container mx-auto px-6">
                <div class="max-w-4xl mx-auto text-center mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold mb-4 text-blue-400 tracking-tight">Detect → Verify → Enforce → Shut Down</h2>
                    <p class="text-gray-400 text-lg">Our AI-powered enforcement workflow</p>
                </div>
                <div class="grid md:grid-cols-4 gap-8">
                    <div class="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition-all duration-300">
                        <div class="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6 text-blue-400">
                            <i data-feather="search" class="w-8 h-8"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-3">Detect</h3>
                        <p class="text-gray-400">AI scans digital and physical supply chains for counterfeit patterns</p>
                    </div>
                    <div class="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition-all duration-300">
                        <div class="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6 text-blue-400">
                            <i data-feather="check-circle" class="w-8 h-8"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-3">Verify</h3>
                        <p class="text-gray-400">Journalist-trained algorithms verify evidence with human precision</p>
                    </div>
                    <div class="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition-all duration-300">
                        <div class="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6 text-blue-400">
                            <i data-feather="shield" class="w-8 h-8"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-3">Enforce</h3>
                        <p class="text-gray-400">Actionable intelligence delivered to global enforcement networks</p>
                    </div>
                    <div class="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition-all duration-300">
                        <div class="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6 text-blue-400">
                            <i data-feather="x-circle" class="w-8 h-8"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-3">Shut Down</h3>
                        <p class="text-gray-400">Production facilities identified and terminated at the source</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Partners Section -->
        <section class="py-24 bg-black">
            <div class="container mx-auto px-6">
                <div class="max-w-4xl mx-auto text-center mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold mb-4 text-blue-400 tracking-tight">AI + OSINT + Real-World Impact</h2>
                    <p class="text-gray-400 text-lg">Trusted by global organizations and enforcement agencies</p>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center">
                    <div class="bg-gray-900 p-6 rounded-lg flex items-center justify-center h-24">
                        <span class="text-gray-300 font-bold text-xl">BBC</span>
                    </div>
                    <div class="bg-gray-900 p-6 rounded-lg flex items-center justify-center h-24">
                        <span class="text-gray-300 font-bold text-xl">CNN</span>
                    </div>
                    <div class="bg-gray-900 p-6 rounded-lg flex items-center justify-center h-24">
                        <span class="text-gray-300 font-bold text-xl">UN</span>
                    </div>
                    <div class="bg-gray-900 p-6 rounded-lg flex items-center justify-center h-24">
                        <span class="text-gray-300 font-bold text-xl">CIA</span>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <custom-footer></custom-footer>

    <script src="components/navbar.js"></script>
    <script src="components/footer.js"></script>
    <script src="script.js"></script>
    <script>
        feather.replace();
        VANTA.GLOBE({
            el: "#hero",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x2563eb,
            backgroundColor: 0x0,
            size: 1.00
        });
    </script>
</body>
</html>