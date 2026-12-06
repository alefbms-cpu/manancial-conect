import { useState } from "react";
import {
  Home,
  Music2,
  CalendarDays,
  Users,
  Plus,
  Search,
  Play,
  Headphones,
  Church
} from "lucide-react";

export default function App() {
  const [pagina, setPagina] = useState("Início");

  const menus = [
    { nome: "Início", icone: Home },
    { nome: "Louvores", icone: Music2 },
    { nome: "Escalas", icone: CalendarDays },
    { nome: "Integrantes", icone: Users }
  ];

  return (
    <div className="app">
      <header className="topo">
        <div className="marca">
          <div className="marca-icone"><Church /></div>
          <div>
            <h1>Manancial Connect</h1>
            <span>MINISTÉRIO DE LOUVOR</span>
          </div>
        </div>
        <div className="perfil">MC</div>
      </header>

      <main className="conteudo">
        <section className="boas-vindas">
          <span>SEJA BEM-VINDO</span>
          <h2>Conectados para adorar.</h2>
          <p>Um só propósito, muitas vozes e um só louvor.</p>
        </section>

        <section className="resumo">
          <div className="resumo-card">
            <Music2 />
            <strong>Louvores</strong>
            <span>Sua biblioteca musical</span>
          </div>
          <div className="resumo-card">
            <CalendarDays />
            <strong>Escalas</strong>
            <span>Organização dos cultos</span>
          </div>
          <div className="resumo-card">
            <Users />
            <strong>Equipe</strong>
            <span>Integrantes do ministério</span>
          </div>
        </section>

        <section className="secao">
          <div className="secao-titulo">
            <div>
              <h2>{pagina}</h2>
              <p>Organize seu ministério de louvor.</p>
            </div>
            <button className="botao-adicionar">
              <Plus size={18} /> Novo
            </button>
          </div>

          {pagina === "Início" && (
            <div className="destaque">
              <Headphones size={35} />
              <h3>Seu ministério conectado</h3>
              <p>
                Aqui você poderá encontrar os louvores,
                acompanhar as escalas e organizar sua equipe.
              </p>
            </div>
          )}

          {pagina === "Louvores" && (
            <div className="vazio">
              <Music2 size={35} />
              <h3>Biblioteca de louvores</h3>
              <p>Em breve, seus louvores estarão organizados aqui.</p>
            </div>
          )}

          {pagina === "Escalas" && (
            <div className="vazio">
              <CalendarDays size={35} />
              <h3>Escalas do ministério</h3>
              <p>Organize os integrantes de cada culto.</p>
            </div>
          )}

          {pagina === "Integrantes" && (
            <div className="vazio">
              <Users size={35} />
              <h3>Nossa equipe</h3>
              <p>Conheça os integrantes do ministério.</p>
            </div>
          )}
        </section>
      </main>

      <nav className="menu">
        {menus.map((item) => {
          const Icone = item.icone;
          return (
            <button
              key={item.nome}
              className={pagina === item.nome ? "ativo" : ""}
              onClick={() => setPagina(item.nome)}
            >
              <Icone size={21} />
              <span>{item.nome}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
