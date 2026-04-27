import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase';
import { LogOut, Save, Plus, Trash2, Edit } from 'lucide-react';

const AdminDashboard = () => {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [companyInfo, setCompanyInfo] = useState({});
  const [services, setServices] = useState([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchData();
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchData();
    });
    
    if(!session) setLoading(false);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: companyData } = await supabase.from('company_info').select('*').single();
      const { data: servicesData } = await supabase.from('services').select('*').order('created_at', { ascending: true });
      
      setCompanyInfo(companyData || {});
      setServices(servicesData || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isLoginMode) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) alert(error.message);
      else alert('Conta criada com sucesso! Por favor faça o login.');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const saveCompanyInfo = async () => {
    const { error } = await supabase.from('company_info').update(companyInfo).eq('id', companyInfo.id);
    if (error) alert(error.message);
    else alert('Informações salvas com sucesso!');
  };

  const addService = async () => {
    const title = prompt('Nome do Serviço:');
    if (!title) return;
    const { error } = await supabase.from('services').insert([{ title, description: 'Descrição aqui', is_active: true }]);
    if (!error) fetchData();
  };

  const deleteService = async (id) => {
    if(window.confirm('Tem certeza?')){
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (!error) fetchData();
    }
  };

  if (loading) return <div className="p-8 text-center">Carregando...</div>;

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <form onSubmit={handleAuth} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin LBC</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" required minLength="6"/>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition">
            {isLoginMode ? 'Entrar' : 'Criar Conta'}
          </button>
          <div className="mt-4 text-center">
            <button type="button" onClick={() => setIsLoginMode(!isLoginMode)} className="text-sm text-indigo-600 hover:underline">
              {isLoginMode ? 'Não tem conta? Criar uma' : 'Já tem conta? Fazer Login'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <nav className="bg-indigo-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">Painel de Controle LBC</h1>
        <button onClick={handleLogout} className="flex items-center gap-2 hover:bg-indigo-700 px-3 py-2 rounded">
          <LogOut size={18} /> Sair
        </button>
      </nav>

      <main className="max-w-5xl mx-auto mt-8 px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Info Form */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Informações Gerais</h2>
            <button onClick={saveCompanyInfo} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition">
              <Save size={16}/> Salvar
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Texto "Sobre a Empresa"</label>
              <textarea value={companyInfo.about_text || ''} onChange={e => setCompanyInfo({...companyInfo, about_text: e.target.value})} className="w-full p-3 border rounded-lg" rows="4"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Link WhatsApp</label>
              <input type="text" value={companyInfo.whatsapp_link || ''} onChange={e => setCompanyInfo({...companyInfo, whatsapp_link: e.target.value})} className="w-full p-3 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / Fixo</label>
              <input type="text" value={companyInfo.phone || ''} onChange={e => setCompanyInfo({...companyInfo, phone: e.target.value})} className="w-full p-3 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
              <input type="text" value={companyInfo.email || ''} onChange={e => setCompanyInfo({...companyInfo, email: e.target.value})} className="w-full p-3 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Instagram Link</label>
              <input type="text" value={companyInfo.instagram_url || ''} onChange={e => setCompanyInfo({...companyInfo, instagram_url: e.target.value})} className="w-full p-3 border rounded-lg" />
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Gerenciar Serviços</h2>
            <button onClick={addService} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition">
              <Plus size={16}/> Novo Serviço
            </button>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {services.map(s => (
              <div key={s.id} className="p-4 border rounded-lg bg-gray-50 flex flex-col gap-2 relative group">
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => deleteService(s.id)} className="p-1 text-red-500 hover:bg-red-100 rounded"><Trash2 size={16}/></button>
                </div>
                <input 
                  type="text" 
                  value={s.title} 
                  onChange={e => {
                    const newS = [...services];
                    const idx = newS.findIndex(x => x.id === s.id);
                    newS[idx].title = e.target.value;
                    setServices(newS);
                  }}
                  onBlur={async (e) => await supabase.from('services').update({title: e.target.value}).eq('id', s.id)}
                  className="font-bold bg-transparent border-b border-transparent focus:border-indigo-300 outline-none w-[90%]"
                />
                <textarea 
                  value={s.description} 
                  onChange={e => {
                    const newS = [...services];
                    const idx = newS.findIndex(x => x.id === s.id);
                    newS[idx].description = e.target.value;
                    setServices(newS);
                  }}
                  onBlur={async (e) => await supabase.from('services').update({description: e.target.value}).eq('id', s.id)}
                  className="text-sm text-gray-600 bg-transparent border-b border-transparent focus:border-indigo-300 outline-none resize-none"
                  rows="2"
                />
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};

export default AdminDashboard;
