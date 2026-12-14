export {};

type Revisao = { id: string; titulo: string; hash: string };
const painel = document.querySelector<HTMLDetailsElement>("#novidades")!;

// Só guardar a edição vista ao abrir a visão geral. Links para um experimento
// ou para o caderno não devem consumir o resumo das mudanças.
function registrarVisita() {
  if (!painel.dataset.revisoes || !document.getElementById("inicio")!.offsetWidth) return;
  const atuais: Revisao[] = JSON.parse(painel.dataset.revisoes);
  delete painel.dataset.revisoes;
  const chave = "manyfold:visita:v1:" + location.pathname;
  let anteriores: Revisao[];
  try {
    const salvo = localStorage.getItem(chave);
    localStorage.setItem(chave, JSON.stringify(atuais));
    if (!salvo) return;
    anteriores = JSON.parse(salvo);
    if (!Array.isArray(anteriores) || anteriores.some(item => !item?.id)) return;
  } catch { return; }

  const lista = painel.querySelector("div")!;
  const antes = new Map(anteriores.map(item => [item.id, item]));
  for (const item of atuais) {
    const anterior = antes.get(item.id);
    antes.delete(item.id);
    if (anterior?.hash === item.hash) continue;
    const link = document.createElement("a");
    link.href = "#" + item.id;
    link.textContent = (anterior ? "Atualizado" : "Novo") + " · " + item.titulo;
    lista.append(link);
  }
  for (const item of antes.values()) {
    const removido = document.createElement("span");
    removido.textContent = "Removido · " + item.titulo;
    lista.append(removido);
  }
  painel.querySelector("summary span")!.textContent = String(lista.childElementCount);
  painel.hidden = !lista.childElementCount;
}

window.addEventListener("hashchange", registrarVisita);
registrarVisita();
