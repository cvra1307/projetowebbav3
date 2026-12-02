/* [ícone, título, categoria, tempo, [passos], dica] */
const T=[
["📶","O que fazer quando o Wi-Fi não funciona","Celular e tecnologia","4 min",["Confira se o Wi-Fi está ligado no aparelho.","Veja se outros aparelhos acessam a mesma rede.","Desligue o roteador da tomada, aguarde 30 segundos e ligue de novo.","Esqueça a rede no aparelho e conecte outra vez com a senha correta.","Aproxime-se do roteador para testar o sinal.","Se continuar sem funcionar, fale com a operadora."],"Se só um aparelho está sem internet, o problema pode estar nas configurações dele.","imagens/wifi.webp"],
["🔐","Como criar uma senha forte e fácil de lembrar","Celular e tecnologia","3 min",["Escolha uma frase fácil de lembrar.","Use uma combinação longa de palavras, números e símbolos.","Não use nome, data de nascimento ou sequências como 123456.","Crie uma senha diferente para cada conta importante.","Ative a verificação em duas etapas quando o serviço oferecer."],"Um gerenciador de senhas confiável ajuda a guardar senhas diferentes.","imagens/senha-forte.webp"],
["📧","Como recuperar uma conta de e-mail","Celular e tecnologia","4 min",["Abra a página ou aplicativo oficial do serviço de e-mail.","Escolha Esqueceu a senha? ou Recuperar conta.","Informe o endereço de e-mail que deseja recuperar.","Confirme sua identidade pelo telefone ou e-mail de recuperação.","Crie uma senha nova e atualize seus dados de recuperação."],"Nunca informe códigos de recuperação a quem entrar em contato por mensagem ou telefone.","imagens/recuperar-email.webp"],
["📄","Como transformar uma foto em PDF pelo celular","Celular e tecnologia","3 min",["Abra a câmera ou o aplicativo de digitalização.","Fotografe o documento numa superfície plana e bem iluminada.","Use a opção de digitalizar para ajustar as bordas.","Salve ou exporte como PDF.","Abra o arquivo e confira se tudo está legível antes de enviar."],"Evite sombras e confira se nenhum trecho ficou fora da imagem.","imagens/foto-para-pdf.webp"],
["💳","Como conferir se uma compra online é confiável","Dinheiro e compras","4 min",["Pesquise o nome da loja e opiniões de outros compradores.","Confira se o endereço do site está escrito corretamente.","Verifique se há CNPJ, endereço e canais de atendimento.","Desconfie de preços muito abaixo dos de outras lojas.","Leia as condições de entrega, troca e devolução.","Prefira meios de pagamento com comprovante e proteção ao comprador."],"Não clique em ofertas de mensagens suspeitas. Digite o endereço oficial da loja.","imagens/loja-online-confiavel.webp"],
["📲","Como fazer um Pix com segurança","Dinheiro e compras","2 min",["Abra o aplicativo oficial do seu banco.","Escolha Pix e informe a chave ou leia o QR Code.","Confira o nome de quem vai receber e o valor.","Confirme somente se tudo estiver correto.","Guarde o comprovante."],"Se alguém pedir um Pix com urgência, confirme por outro canal antes.","imagens/pix.webp"],
["🚨","Como reconhecer e evitar golpes por mensagem","Dinheiro e compras","3 min",["Desconfie de pedidos urgentes de dinheiro, códigos ou senhas.","Não clique em links desconhecidos nem baixe arquivos suspeitos.","Se um conhecido pedir dinheiro, confirme por ligação antes de transferir.","Ative a verificação em duas etapas nas suas contas.","Se cair em um golpe, avise o banco e registre um boletim de ocorrência."],"Golpistas criam pressa de propósito. Pare, respire e confirme.","imagens/golpes-por-mensagem.webp"],
["🍚","Como cozinhar arroz","Cozinha e alimentação","25 min",["Lave 1 xícara de arroz até a água ficar quase clara.","Refogue o arroz com um fio de óleo e um pouco de alho.","Junte 2 xícaras de água quente e uma pitada de sal.","Tampe e cozinhe em fogo baixo por cerca de 15 minutos, até secar a água.","Desligue, deixe tampado por 5 minutos e solte com um garfo."],"A regra é simples: 1 de arroz para 2 de água.","imagens/como-cozinhar-arroz.webp"],
["🧺","Como lavar roupa","Roupas","3 min",["Separe as roupas por cor: brancas, claras e escuras.","Leia a etiqueta de cada peça.","Coloque na máquina sem lotar e use a quantidade de sabão indicada.","Escolha o programa conforme o tipo de roupa.","Estenda as peças assim que terminar, para não ficarem com cheiro."],"Roupa nova de cor forte vai melhor lavada separada nas primeiras vezes.","imagens/como-lavar-roupas.webp"],
["🔥","O que fazer em caso de princípio de incêndio","Cuidados e segurança","2 min",["Avise as pessoas próximas e ligue para o 193.","Saia pela rota de fuga e não use elevadores.","Feche as portas ao sair, se puder fazer isso sem risco.","Não tente combater o fogo se ele estiver se espalhando ou houver muita fumaça.","Vá para um local seguro e não volte ao imóvel."],"A prioridade é sair em segurança. Nunca jogue água em fogo de óleo ou de equipamento elétrico.","imagens/principio-de-incendio.webp"]
];

const $=id=>document.getElementById(id);
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const esc=s=>s.replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const cats=["Todos",...new Set(T.map(x=>x[2]))];
const done=T.map(()=>new Set());
let cat="Todos",cur=-1;

$("cats").innerHTML=cats.map(c=>{
  const n=c==="Todos"?T.length:T.filter(x=>x[2]===c).length;
  return `<button class="cat" type="button" data-c="${c}" aria-pressed="${c===cat}">${c}<span>${n}</span></button>`;
}).join("");

$("grid").innerHTML=T.map((x,n)=>`<button class="card" type="button" data-n="${n}">${x[6]?`<img class="thumb" src="${x[6]}" alt="Ilustração: ${esc(x[1])}" loading="lazy">`:""}<span class="ico" aria-hidden="true">${x[0]}</span><span class="t">${esc(x[1])}</span><span class="m">${esc(x[2])} · ${x[4].length} passos · ${x[3]}</span><span class="bar"><i></i></span></button>`).join("");

function apply(){
  const q=norm($("q").value.trim());let shown=0;
  document.querySelectorAll(".card").forEach(el=>{
    const x=T[el.dataset.n];
    const ok=(cat==="Todos"||x[2]===cat)&&(!q||norm(x[1]+" "+x[2]).includes(q));
    el.hidden=!ok;if(ok)shown++;
  });
  $("count").textContent=shown+(shown===1?" tutorial":" tutoriais");
  $("empty").hidden=shown>0;
}
function progress(n){
  const total=T[n][4].length,d=done[n].size,pct=d/total*100;
  document.querySelector(`.card[data-n="${n}"] .bar i`).style.width=pct+"%";
  if(n===cur){
    $("ptext").textContent=d===total?"Tudo pronto! 🎉":`${d} de ${total} etapas`;
    $("pfill").style.width=pct+"%";
  }
}
function openT(n){
  cur=n;const x=T[n];
  $("dlg").innerHTML=`<div class="dh"><span class="ico" aria-hidden="true">${x[0]}</span><div><h2>${esc(x[1])}</h2><span class="m">${esc(x[2])} · ${x[3]}</span></div><button class="x" type="button" data-close aria-label="Fechar">×</button></div>
<div class="db">${x[6]?`<img class="tutorial-image" src="${x[6]}" alt="Ilustração do tutorial: ${esc(x[1])}">`:`<div class="video" role="img" aria-label="Imagem ilustrativa ainda não disponível"><div>Imagem ilustrativa em breve</div></div>`}
<div class="prow"><span id="ptext"></span><button class="reset" type="button" data-reset>Reiniciar</button></div>
<div class="ptrack"><span class="pfill" id="pfill"></span></div>
<ol>${x[4].map((s,i)=>`<li><label class="step"><input type="checkbox" data-i="${i}"${done[n].has(i)?" checked":""}><span>${esc(s)}</span></label></li>`).join("")}</ol>
<p class="tip"><strong>Dica:</strong> ${esc(x[5])}</p></div>`;
  $("dlg").showModal();$("dlg").scrollTop=0;progress(n);
}

$("q").addEventListener("input",apply);
$("cats").addEventListener("click",e=>{
  const b=e.target.closest(".cat");if(!b)return;
  cat=b.dataset.c;
  document.querySelectorAll(".cat").forEach(c=>c.setAttribute("aria-pressed",c===b));
  apply();
});
$("grid").addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openT(+c.dataset.n);});
$("dlg").addEventListener("click",e=>{
  if(e.target===$("dlg")||e.target.closest("[data-close]"))$("dlg").close();
  else if(e.target.closest("[data-reset]")){
    done[cur].clear();$("dlg").querySelectorAll("input").forEach(i=>i.checked=false);progress(cur);
  }
});
$("dlg").addEventListener("change",e=>{
  const i=+e.target.dataset.i;
  e.target.checked?done[cur].add(i):done[cur].delete(i);
  progress(cur);
});
apply();
