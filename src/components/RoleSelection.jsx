import { useNavigate } from 'react-router-dom';

const RoleSelection = ({ cards }) => {
  const navigate = useNavigate();

  return (
    <>
      {cards.map((card) => (
        <article key={card.title} className="group rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-slate-950/95">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-2xl">
            {card.icon}
          </div>
          <h3 className="mt-6 text-xl font-semibold text-white">{card.title}</h3>
          <p className="mt-3 text-slate-400">{card.description}</p>
          <button 
            onClick={() => navigate('/login')}
            className="mt-8 inline-flex rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400">
            Get Started
          </button>
        </article>
      ))}
    </>
  );
};

export default RoleSelection;
