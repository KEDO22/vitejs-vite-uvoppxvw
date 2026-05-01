import React, { useState } from 'react';

const TECNICI = [
  { id: 't1', nome: 'Mario Rossi', ruolo: 'Fonico' },
  { id: 't2', nome: 'Luca Bianchi', ruolo: 'Datore Luci' },
  { id: 't3', nome: 'Giulia Verdi', ruolo: 'Video' },
];

const MAGAZZINO = [
  { id: 'm1', nome: 'L-Acoustics Kara', qta: 12 },
  { id: 'm2', nome: 'Yamaha QL5', qta: 2 },
  { id: 'm3', nome: 'Robe Pointe', qta: 24 },
];

const FURGONI = [
  { id: 'f1', nome: 'Fiat Ducato Maxi', targa: 'AB123CD' },
  { id: 'f2', nome: 'Iveco Daily', targa: 'EF456GH' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('lavori');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [lavori, setLavori] = useState([]);
  
  const [form, setForm] = useState({
    titolo: '',
    giorni: [{ data: '', tipo: 'Evento' }],
    tecnici: [],
    materiali: [],
    furgoni: []
  });

  const aggiungiGiorno = () => {
    setForm({ ...form, giorni: [...form.giorni, { data: '', tipo: 'Evento' }] });
  };

  const aggiornaGiorno = (index, campo, valore) => {
    const nuoviGiorni = [...form.giorni];
    nuoviGiorni[index][campo] = valore;
    setForm({ ...form, giorni: nuoviGiorni });
  };

  const rimuoviGiorno = (index) => {
    if (form.giorni.length === 1) return;
    const nuoviGiorni = form.giorni.filter((_, i) => i !== index);
    setForm({ ...form, giorni: nuoviGiorni });
  };

  const salvaLavoro = () => {
    if (!form.titolo) return alert('Inserisci il titolo del lavoro');
    setLavori([{ ...form, id: Date.now() }, ...lavori]);
    setIsFormOpen(false);
    setForm({ titolo: '', giorni: [{ data: '', tipo: 'Evento' }], tecnici: [], materiali: [], furgoni: [] });
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 flex flex-col">
      
      <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 flex items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight">
                ON<span className="text-red-600">AIR</span>
              </h1>
              <span className="bg-gray-800 text-xs px-2 py-1 rounded-md text-gray-300 hidden sm:block">Admin</span>
            </div>
            <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto no-scrollbar">
              {['lavori', 'calendario', 'magazzino', 'furgoni'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-2 rounded-md text-sm font-medium capitalize transition-colors whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-red-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {activeTab === 'lavori' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Gestione Lavori</h2>
                <p className="text-sm text-gray-500">Aggiungi e monitora i lavori del service.</p>
              </div>
              
              <button 
                onClick={() => setIsFormOpen(!isFormOpen)}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-all ${
                  isFormOpen 
                    ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
                    : 'bg-red-600 text-white hover:bg-red-700 shadow-sm'
                }`}
              >
                {isFormOpen ? (
                  <>
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Annulla
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Nuovo Lavoro
                  </>
                )}
              </button>
            </div>

            {isFormOpen && (
              <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100 bg-gray-50">
                  <h3 className="text-lg font-semibold text-gray-800">Dettagli Nuovo Lavoro</h3>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome Evento / Cliente *</label>
                        <input 
                          type="text" 
                          placeholder="Es. Concerto Piazza Roma" 
                          className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                          value={form.titolo}
                          onChange={(e) => setForm({...form, titolo: e.target.value})}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="block text-sm font-medium text-gray-700">Date e Fasi *</label>
                          <button onClick={aggiungiGiorno} className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-1">
                            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                            Aggiungi
                          </button>
                        </div>
                        <div className="space-y-2">
                          {form.giorni.map((giorno, idx) => (
                            <div key={idx} className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
                              <input 
                                type="date" 
                                className="flex-1 bg-white border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-red-500"
                                value={giorno.data}
                                onChange={(e) => aggiornaGiorno(idx, 'data', e.target.value)}
                              />
                              <select 
                                className="flex-1 bg-white border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-red-500"
                                value={giorno.tipo}
                                onChange={(e) => aggiornaGiorno(idx, 'tipo', e.target.value)}
                              >
                                <option>Allestimento</option>
                                <option>Evento</option>
                                <option>Smontaggio</option>
                              </select>
                              <button onClick={() => rimuoviGiorno(idx)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Aggiungi Tecnico</label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <select className="flex-1 border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-red-500 bg-white">
                            <option value="">Seleziona...</option>
                            {TECNICI.map(t => <option key={t.id}>{t.nome} ({t.ruolo})</option>)}
                          </select>
                          <div className="flex gap-2">
                            <input type="time" className="border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-red-500 bg-white" title="Orario" />
                            <button className="bg-gray-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-900 whitespace-nowrap">Aggiungi</button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Aggiungi Materiale</label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <select className="flex-1 border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-red-500 bg-white">
                            <option value="">Seleziona articolo...</option>
                            {MAGAZZINO.map(m => <option key={m.id}>{m.nome}</option>)}
                          </select>
                          <div className="flex gap-2">
                            <input type="number" placeholder="Q.tà" min="1" className="w-20 border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-red-500 bg-white text-center" />
                            <button className="bg-gray-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-900 whitespace-nowrap">Aggiungi</button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Assegna Furgone (Opzionale)</label>
                        <select className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-red-500 bg-white">
                          <option value="">Nessun furgone</option>
                          {FURGONI.map(f => <option key={f.id}>{f.nome} - {f.targa}</option>)}
                        </select>
                      </div>

                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-end">
                  <button 
                    onClick={salvaLavoro}
                    className="w-full sm:w-auto bg-green-600 text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-green-700 shadow-sm transition-colors"
                  >
                    Salva Lavoro
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Lavori in Programma</h3>
              {lavori.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-dashed border-gray-300 p-8 text-center">
                  <p className="text-gray-500 text-sm">Nessun lavoro inserito. Usa il pulsante "Nuovo Lavoro" per iniziare.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {lavori.map(lavoro => (
                    <div key={lavoro.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 border-l-4 border-l-red-500 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-900">{lavoro.titolo}</h4>
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-medium">
                          {lavoro.giorni.length} Fasi
                        </span>
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        {lavoro.giorni[0].data ? `Dal ${lavoro.giorni[0].data}` : 'Date non impostate'}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {activeTab !== 'lavori' && (
          <div className="bg-white rounded-xl shadow-sm border border-dashed border-gray-300 p-8 text-center">
            <h2 className="text-xl font-bold text-gray-700 capitalize mb-2">Sezione {activeTab}</h2>
            <p className="text-gray-500 text-sm">Questa sezione verrà sviluppata nei prossimi step.</p>
          </div>
        )}

      </main>
    </div>
  );
}
