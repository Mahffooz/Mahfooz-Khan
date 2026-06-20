import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Property } from "../types.ts";
import { useAuth } from "../lib/auth-context.tsx";
import { motion, AnimatePresence } from "motion/react";
import { Bed, Bath, Square, MapPin, Send, MessageSquare, Sparkles, ChevronLeft, Calendar, ShieldCheck } from "lucide-react";

export default function PropertyDetails() {
  const { id } = useParams();
  const { user, signIn, getToken } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // AI Chat State
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/properties/${id}`)
      .then(res => res.json())
      .then(data => {
        setProperty(data);
        setLoading(false);
      });
  }, [id]);

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      signIn();
      return;
    }

    setSubmitting(true);
    try {
      const token = await getToken();
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          propertyId: property?.id,
          message: inquiryMessage
        })
      });

      if (res.ok) {
        setSubmitStatus('success');
        setInquiryMessage("");
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatMessage("");
    setAiLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          propertyContext: property
        })
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { role: 'ai', text: data.text }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', text: "I'm sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center text-indigo-400">Loading exquisite details...</div>;
  if (!property) return <div className="h-screen flex items-center justify-center text-white">Property not found.</div>;

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4">
      <Link to="/properties" className="inline-flex items-center text-slate-400 hover:text-white mb-8 group">
        <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
        Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="aspect-video rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl"
          >
            <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>

          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-2">{property.title}</h1>
                <div className="flex items-center text-slate-400">
                  <MapPin className="w-5 h-5 mr-2 text-indigo-400" />
                  {property.address}, {property.city}, {property.state} {property.zipCode}
                </div>
              </div>
              <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400">
                ${Number(property.price).toLocaleString()}{property.type === 'rent' && '/mo'}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-white/5 rounded-3xl border border-white/10 mb-12">
              <div className="flex flex-col items-center">
                <Bed className="w-6 h-6 text-indigo-400 mb-2" />
                <span className="text-xl font-bold text-white">{property.bedrooms}</span>
                <span className="text-xs uppercase tracking-widest text-slate-500">Bedrooms</span>
              </div>
              <div className="flex flex-col items-center">
                <Bath className="w-6 h-6 text-indigo-400 mb-2" />
                <span className="text-xl font-bold text-white">{property.bathrooms}</span>
                <span className="text-xs uppercase tracking-widest text-slate-500">Bathrooms</span>
              </div>
              <div className="flex flex-col items-center">
                <Square className="w-6 h-6 text-indigo-400 mb-2" />
                <span className="text-xl font-bold text-white">{property.squareFeet.toLocaleString()}</span>
                <span className="text-xs uppercase tracking-widest text-slate-500">Sq Feet</span>
              </div>
              <div className="flex flex-col items-center">
                <Calendar className="w-6 h-6 text-indigo-400 mb-2" />
                <span className="text-xl font-bold text-white">2024</span>
                <span className="text-xs uppercase tracking-widest text-slate-500">Built</span>
              </div>
            </div>

            <div className="prose prose-invert max-w-none">
              <h2 className="font-display text-2xl font-bold text-white mb-4">About this property</h2>
              <p className="text-slate-400 text-lg leading-relaxed">{property.description}</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Inquiry Form */}
          <div className="p-8 bg-slate-900 border border-white/5 rounded-[2rem] shadow-xl sticky top-24">
            <h3 className="font-display text-2xl font-bold text-white mb-6">Schedule a Viewing</h3>
            
            {submitStatus === 'success' ? (
              <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-2xl text-green-400 text-center">
                <ShieldCheck className="w-12 h-12 mx-auto mb-4" />
                <h4 className="font-bold mb-2">Request Submitted</h4>
                <p className="text-sm">An agent will contact you within 24 hours to arrange a private viewing.</p>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-4">
                <textarea 
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="I'm interested in this property and would like to schedule a viewing..."
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                />
                <button 
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
                >
                  {submitting ? "Sending..." : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Inquiry
                    </>
                  )}
                </button>
                {!user && <p className="text-center text-xs text-slate-500">You'll be asked to sign in.</p>}
              </form>
            )}

            {/* AI Assistant Tooltip/Box */}
            <div className="mt-8 pt-8 border-t border-white/5">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-violet-600/20 border border-violet-500/30 rounded-lg">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                </div>
                <h4 className="font-bold text-white">Luxe AI Concierge</h4>
              </div>

              <div className="bg-white/5 rounded-2xl p-4 h-64 flex flex-col">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 custom-scrollbar">
                  {chatHistory.length === 0 && (
                    <p className="text-xs text-slate-500 text-center mt-10 italic">
                      Ask me anything about this property or investment potential.
                    </p>
                  )}
                  {chatHistory.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] px-3 py-2 rounded-xl text-xs ${
                        msg.role === 'user' 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-white/10 text-slate-300'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {aiLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 text-slate-300 px-3 py-2 rounded-xl text-xs animate-pulse">...</div>
                    </div>
                  )}
                </div>
                <form onSubmit={handleAiChat} className="relative">
                  <input 
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Ask AI..."
                    className="w-full bg-slate-950 border border-white/10 rounded-lg pl-3 pr-10 py-2 text-xs text-white focus:ring-1 focus:ring-violet-500 outline-none"
                  />
                  <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-violet-400 hover:text-white">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
