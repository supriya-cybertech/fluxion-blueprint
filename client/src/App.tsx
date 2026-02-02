import { motion, AnimatePresence } from 'framer-motion'
import { Heart, BookOpen, Users, Leaf, ArrowRight, ShieldCheck, TrendingUp, Sun, Moon, Sparkles, Activity, CheckCircle2, ChevronRight } from 'lucide-react'
import { useTheme } from './hooks/useTheme'
import { useState, useEffect } from 'react'
import { MeshBackground } from './components/MeshBackground'

function App() {
    const { theme, toggleTheme } = useTheme();
    const [apiStatus, setApiStatus] = useState<'loading' | 'connected' | 'error'>('loading');

    useEffect(() => {
        fetch('/api/')
            .then(res => res.text())
            .then(() => setApiStatus('connected'))
            .catch(() => setApiStatus('error'));
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 font-sans selection:bg-primary/20">
            <MeshBackground />

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/70 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
                                <Sparkles size={18} />
                            </div>
                            <span className="font-bold text-xl tracking-tight">Fluxion</span>
                        </div>

                        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                            <a href="#" className="hover:text-primary transition-colors">Discover</a>
                            <a href="#" className="hover:text-primary transition-colors">Marketplace</a>
                            <a href="#" className="hover:text-primary transition-colors">Institutions</a>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all ${apiStatus === 'connected' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' :
                            apiStatus === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-600' : 'bg-amber-500/10 border-amber-500/20 text-amber-600'
                            }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${apiStatus === 'connected' ? 'bg-emerald-500 animate-pulse' : 'bg-current'}`} />
                            {apiStatus === 'connected' ? 'Fluxion Live' : 'Offline'}
                        </div>

                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-md hover:bg-secondary transition-colors border border-border/40"
                            title="Toggle Theme"
                        >
                            {theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        <button className="hidden sm:block text-sm font-semibold px-4 py-2 rounded-md hover:bg-secondary transition-colors">
                            Log in
                        </button>
                        <button className="bg-primary text-primary-foreground text-sm font-semibold px-5 py-2 rounded-md hover:opacity-90 transition-all shadow-md active:scale-95">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            <main>
                {/* Modern Hero Section */}
                <section className="pt-32 pb-24 px-6 overflow-hidden">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6">
                                <CheckCircle2 size={14} /> Trusted by 50,000+ Achievers
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                                Invest in the <br />
                                <span className="text-secondary-foreground/60">Success of Humans.</span>
                            </h1>
                            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                                The first platform where personal development meets capital. Launch your own **Development Bond** or back high-potential individuals worldwide.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95">
                                    Launch Your Bond <ArrowRight size={18} />
                                </button>
                                <button className="flex items-center justify-center gap-2 bg-background border border-border px-8 py-4 rounded-xl font-bold hover:bg-secondary transition-all">
                                    Explore Marketplace
                                </button>
                            </div>

                            <div className="mt-12 flex items-center gap-8 border-t border-border/40 pt-8">
                                <div>
                                    <div className="text-2xl font-bold">$124M+</div>
                                    <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Total Value Funded</div>
                                </div>
                                <div className="w-px h-8 bg-border/40" />
                                <div>
                                    <div className="text-2xl font-bold">14.2%</div>
                                    <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Avg. Annual Growth</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="relative bg-card border border-border shadow-2xl rounded-3xl p-8 overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8">
                                    <TrendingUp className="text-primary w-12 h-12 opacity-20 group-hover:opacity-100 transition-opacity" />
                                </div>

                                <div className="flex items-center gap-4 mb-10">
                                    <div className="w-16 h-16 rounded-2xl bg-secondary animate-pulse" />
                                    <div>
                                        <div className="h-5 w-32 bg-secondary rounded-full mb-2" />
                                        <div className="h-3 w-48 bg-secondary/60 rounded-full" />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border/20">
                                            <div className="flex gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-background border border-border/40" />
                                                <div>
                                                    <div className="h-4 w-24 bg-foreground/10 rounded-full mb-1" />
                                                    <div className="h-2 w-16 bg-foreground/5 rounded-full" />
                                                </div>
                                            </div>
                                            <ChevronRight size={16} className="text-muted-foreground" />
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-10 p-6 bg-primary/5 rounded-2xl border border-primary/10">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Current Funding</div>
                                            <div className="text-3xl font-black">$42,500 <span className="text-sm font-medium opacity-40">/ $50k</span></div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs font-bold opacity-40 uppercase mb-1">Backers</div>
                                            <div className="text-xl font-bold">182</div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mt-6 p-4 rounded-xl bg-background/50 border border-border/20">
                                        <div>
                                            <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">Yield</div>
                                            <div className="text-sm font-bold text-emerald-500">+12.5%</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">Maturity</div>
                                            <div className="text-sm font-bold">Oct 2026</div>
                                        </div>
                                    </div>
                                    <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 1.5, delay: 1 }} className="h-full bg-primary" />
                                    </div>
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -z-10 -bottom-8 -right-8 w-64 h-64 bg-primary/10 blur-[80px] rounded-full" />
                            <div className="absolute -z-10 -top-8 -left-8 w-48 h-48 bg-secondary/20 blur-[60px] rounded-full" />
                        </motion.div>
                    </div>
                </section>

                {/* Core Dimensions */}
                <section className="py-24 bg-secondary/20 border-y border-border/40">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold mb-4">Precision Verification</h2>
                            <p className="text-muted-foreground max-w-xl mx-auto">Our multi-layered verification web ensures every achievement is accurate, verifiable, and transparent.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <DimensionCard icon={<Heart className="text-red-500" />} title="Health" desc="Verifiable data from wearables and health stacks." color="red" />
                            <DimensionCard icon={<BookOpen className="text-blue-500" />} title="Knowledge" desc="Proof Academy, certifications, and GitHub activity." color="blue" />
                            <DimensionCard icon={<Users className="text-purple-500" />} title="Social" desc="Peer attestations and community impact scores." color="purple" />
                            <DimensionCard icon={<Leaf className="text-emerald-500" />} title="Legacy" desc="Climate contributions and sustainable lifestyle." color="emerald" />
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="py-24 px-6">
                    <div className="max-w-5xl mx-auto bg-foreground text-background rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-primary/5 -z-0" />
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10 tracking-tight">Ready to tokenize <br /> your future?</h2>
                        <p className="text-background/60 text-lg mb-10 max-w-lg mx-auto relative z-10">Join the waitlist for the ThriveCoin Mainnet launch and be the first to issue your personal bond.</p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                            <button className="bg-primary text-primary-foreground px-10 py-4 rounded-xl font-bold hover:scale-105 transition-all shadow-xl">Join the Waitlist</button>
                            <button className="bg-transparent border border-background/20 px-10 py-4 rounded-xl font-bold hover:bg-background/10 transition-all">Read Manifesto</button>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-12 border-t border-border/40">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white text-[10px] font-bold">F</div>
                        <span className="font-bold text-lg tracking-tight">Fluxion</span>
                    </div>
                    <div className="flex gap-8 text-sm text-muted-foreground font-medium">
                        <a href="#" className="hover:text-foreground">Terms</a>
                        <a href="#" className="hover:text-foreground">Privacy</a>
                        <a href="#" className="hover:text-foreground">Docs</a>
                        <a href="#" className="hover:text-foreground">Contact</a>
                    </div>
                    <p className="text-sm text-muted-foreground italic">© 2026 Fluxion. Human Progress Tokenized.</p>
                </div>
            </footer>
        </div>
    )
}

function DimensionCard({ icon, title, desc, color }: { icon: React.ReactNode, title: string, desc: string, color: string }) {
    const colorMap: Record<string, string> = {
        red: 'hover:border-red-500/30',
        blue: 'hover:border-blue-500/30',
        purple: 'hover:border-purple-500/30',
        emerald: 'hover:border-emerald-500/30',
    }

    return (
        <div className={`p-8 bg-card border border-border/50 rounded-2xl transition-all duration-300 group ${colorMap[color]} shadow-sm hover:shadow-xl`}>
            <div className="w-12 h-12 bg-secondary/50 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
        </div>
    )
}

export default App
