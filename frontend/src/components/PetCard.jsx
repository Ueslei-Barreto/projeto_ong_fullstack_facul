import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function PetCard({ pet }) {
  const fotoUrl = pet.foto_url
    ? `${API_URL}${pet.foto_url}`
    : 'https://placehold.co/300x200/fef3c7/f97316?text=🐾+Sem+foto';

  return (
    <Link to={`/pet/${pet.id}`} style={{ display: 'block' }}>
      <div className="card" style={{
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
      }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        }}
      >
        <div style={{ position: 'relative' }}>
          <img
            src={fotoUrl}
            alt={pet.nome}
            style={{ width: '100%', height: 200, objectFit: 'cover' }}
          />
          <span
            className={`badge badge-${pet.status}`}
            style={{ position: 'absolute', top: 12, right: 12 }}
          >
            {pet.status}
          </span>
        </div>

        <div style={{ padding: '16px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>{pet.nome}</h3>
          <p style={{ color: '#78716c', fontSize: '0.9rem', marginBottom: 12 }}>
            {pet.raca || pet.especie} · {pet.porte} · {pet.sexo}
            {pet.idade_anos ? ` · ${pet.idade_anos} ano${pet.idade_anos !== 1 ? 's' : ''}` : ''}
          </p>

          <div style={{ display: 'flex', gap: 8 }}>
            {pet.vacinado && (
              <span style={{ fontSize: '0.75rem', background: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: 20, fontWeight: 700 }}>
                ✅ Vacinado
              </span>
            )}
            {pet.castrado && (
              <span style={{ fontSize: '0.75rem', background: '#dbeafe', color: '#1e40af', padding: '2px 8px', borderRadius: 20, fontWeight: 700 }}>
                ✂️ Castrado
              </span>
            )}
          </div>

          <p style={{ marginTop: 12, color: '#57534e', fontSize: '0.88rem', lineHeight: 1.5,
            overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {pet.descricao || 'Esperando um lar cheio de amor! 🐾'}
          </p>
        </div>
      </div>
    </Link>
  );
}
