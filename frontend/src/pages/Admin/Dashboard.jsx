import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import api from '../../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, disponiveis: 0, reservados: 0, adotados: 0, solicitacoes: 0 });

  useEffect(() => {
    const buscar = async () => {
      try {
        const [petsRes, adocoesRes] = await Promise.all([
          api.get('/pets', { params: { status: 'todos' } }),
          api.get('/adocoes'),
        ]);
        const pets = petsRes.data;
        setStats({
          total: pets.length,
          disponiveis: pets.filter(p => p.status === 'disponivel').length,
          reservados:  pets.filter(p => p.status === 'reservado').length,
          adotados:    pets.filter(p => p.status === 'adotado').length,
          solicitacoes: adocoesRes.data.filter(a => a.status === 'pendente').length,
        });
      } catch (err) {}
    };
    buscar();
  }, []);

  const cards = [
    { label: 'Total de Pets', value: stats.total, icon: '🐾', cor: '#f97316' },
    { label: 'Disponíveis', value: stats.disponiveis, icon: '✅', cor: '#22c55e' },
    { label: 'Reservados', value: stats.reservados, icon: '⏳', cor: '#eab308' },
    { label: 'Adotados', value: stats.adotados, icon: '🏠', cor: '#3b82f6' },
    { label: 'Solicitações Pendentes', value: stats.solicitacoes, icon: '📩', cor: '#a855f7' },
  ];

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <main style={{ marginLeft: 240, flex: 1, padding: 40, minHeight: '100vh', background: '#fafaf9' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', marginBottom: 8 }}>
          Dashboard
        </h1>
        <p style={{ color: '#78716c', marginBottom: 32 }}>Visão geral da ONG</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20, marginBottom: 40 }}>
          {cards.map(card => (
            <div key={card.label} className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>{card.icon}</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: card.cor }}>{card.value}</div>
              <div style={{ color: '#78716c', fontSize: '0.9rem', marginTop: 4 }}>{card.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          <Link to="/admin/pets/novo" className="btn btn-primary">+ Cadastrar novo pet</Link>
          <Link to="/admin/adocoes" className="btn btn-outline">Ver solicitações</Link>
        </div>
      </main>
    </div>
  );
}
