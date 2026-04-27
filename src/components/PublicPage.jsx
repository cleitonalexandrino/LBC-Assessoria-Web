import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { MessageCircle, Briefcase, MapPin, Mail, Phone, ChevronRight, ArrowUpRight } from 'lucide-react';

const PublicPage = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    if (!supabase) {
      console.error("Supabase client não configurado.");
      setLoading(false);
      return;
    }
    try {
      const { data: companyData } = await supabase.from('company_info').select('*').single();
      const { data: servicesData } = await supabase.from('services').select('*').eq('is_active', true).order('created_at', { ascending: true });
      
      setCompanyInfo(companyData);
      setServices(servicesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#071218] flex items-center justify-center">
      <div className="w-16 h-16 border-t-2 border-l-2 border-[#D4AF37] rounded-full animate-spin"></div>
    </div>
  );

  if (!supabase) return (
    <div className="min-h-screen bg-[#071218] text-white flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-3xl font-bold text-red-500 mb-4">Faltam as Variáveis de Ambiente!</h1>
      <p className="text-xl">Você esqueceu de adicionar as chaves do Supabase na aba "Environment Variables" da Vercel.</p>
      <p className="mt-4 text-gray-400">Por favor, adicione <strong>VITE_SUPABASE_URL</strong> e <strong>VITE_SUPABASE_ANON_KEY</strong> e faça o Redeploy.</p>
    </div>
  );

  return (
    <div className="min-h-screen selection:bg-[#D4AF37] selection:text-[#071218] overflow-x-hidden">
      
      {/* Editorial Navbar */}
      <nav className="fixed w-full z-50 mix-blend-difference py-6 px-8 md:px-16 flex justify-between items-center transition-all">
        <div className="text-2xl md:text-3xl font-bold tracking-widest uppercase" style={{ fontFamily: 'Cormorant Garamond' }}>
          LBC.
        </div>
        <div className="hidden md:flex gap-12 text-sm font-semibold tracking-widest uppercase">
          <a href="#sobre" className="hover:text-[#D4AF37] transition-colors">A Firma</a>
          <a href="#servicos" className="hover:text-[#D4AF37] transition-colors">Expertise</a>
          <a href="#contato" className="hover:text-[#D4AF37] transition-colors">Contato</a>
        </div>
      </nav>

      {/* Hero Section - Minimalist & Bold */}
      <header className="relative min-h-screen flex items-center px-8 md:px-16 pt-20">
        <div className="max-w-6xl relative z-10 w-full">
          <p className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase mb-6 reveal-up text-sm md:text-base">
            Assessoria & Consultoria Trabalhista
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] font-normal mb-8 reveal-up delay-100">
            Segurança <br className="hidden md:block"/>
            <span className="italic text-glow text-white/90">Institucional.</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-16 md:mt-32">
            <div className="md:col-span-5 reveal-up delay-200">
              <p className="text-lg md:text-xl font-light text-[#F7F7F7]/70 leading-relaxed">
                {companyInfo?.about_text || "Excelência de uma década garantindo a conformidade legal do seu negócio e sua paz de espírito."}
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9 flex flex-col items-start md:items-end justify-end reveal-up delay-300">
              <a href={companyInfo?.whatsapp_link || "#"} target="_blank" rel="noreferrer" 
                 className="group relative inline-flex items-center gap-4 bg-white text-[#071218] px-8 py-5 rounded-none font-bold tracking-widest uppercase overflow-hidden transition-all hover:bg-[#D4AF37]">
                <span>Fale Conosco</span>
                <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Ambient Dark Gradient */}
        <div className="absolute right-0 top-0 w-1/2 h-screen bg-gradient-to-bl from-[#0A1A24] to-transparent pointer-events-none -z-10"></div>
      </header>

      {/* Editorial Services Section */}
      <section id="servicos" className="py-32 px-8 md:px-16 bg-[#040A0D] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 reveal-up">
            <h2 className="text-5xl md:text-7xl font-normal leading-tight">Nossa <br/><span className="italic text-[#D4AF37]">Expertise</span></h2>
            <p className="max-w-sm text-[#F7F7F7]/60 mt-8 md:mt-0 font-light text-lg">Soluções elaboradas sob medida para demandas trabalhistas complexas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {services.map((service, index) => (
              <div key={service.id} className="group cursor-pointer reveal-up" style={{ animationDelay: `${(index % 3) * 100}ms` }}>
                <div className="h-px w-full bg-white/10 mb-8 group-hover:bg-[#D4AF37] transition-colors duration-500"></div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[#D4AF37] font-mono text-sm tracking-widest">0{index + 1}</span>
                  <Briefcase className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl md:text-3xl font-medium mb-4 group-hover:-translate-y-1 transition-transform duration-300">{service.title}</h3>
                <p className="text-[#F7F7F7]/50 font-light leading-relaxed group-hover:text-[#F7F7F7]/80 transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brutalist Footer */}
      <footer id="contato" className="relative pt-32 pb-16 px-8 md:px-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#D4AF37] -z-20"></div>
        <div className="absolute inset-0 bg-black/90 -z-10 mix-blend-multiply"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="text-4xl md:text-6xl font-normal mb-8">Vamos <br/>Conversar.</h2>
              {companyInfo?.whatsapp_link && (
                <a href={companyInfo.whatsapp_link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-4 text-xl md:text-2xl hover:text-[#D4AF37] transition-colors border-b border-white/20 pb-2">
                  <MessageCircle className="w-6 h-6" /> Iniciar no WhatsApp
                </a>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 font-light">
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-[#D4AF37] mb-6">Contatos</h4>
                <ul className="space-y-4 text-[#F7F7F7]/70">
                  {companyInfo?.phone && <li className="flex items-center gap-3"><Phone className="w-4 h-4"/> {companyInfo.phone}</li>}
                  {companyInfo?.email && <li className="flex items-center gap-3"><Mail className="w-4 h-4"/> {companyInfo.email}</li>}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-[#D4AF37] mb-6">Localização</h4>
                {companyInfo?.address && (
                  <p className="text-[#F7F7F7]/70 leading-relaxed flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0"/>
                    {companyInfo.address}
                  </p>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-[#F7F7F7]/40 font-mono tracking-widest uppercase">
            <p>&copy; {new Date().getFullYear()} LBC Assessoria.</p>
            {companyInfo?.instagram_url && (
              <a href={companyInfo.instagram_url} target="_blank" rel="noreferrer" className="hover:text-white transition-colors mt-4 md:mt-0">
                Instagram
              </a>
            )}
          </div>
        </div>
      </footer>

    </div>
  );
};

export default PublicPage;
