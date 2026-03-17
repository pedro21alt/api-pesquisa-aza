const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors()); // Libera o CORS que deu dor de cabeça mais cedo!
app.use(express.json()); // Permite receber a caixa em formato JSON

// Aqui é a porta de entrada da sua própria API
app.post('/enviar-pesquisa', async (req, res) => {
    
    // 1. Pegamos o pacote que veio do seu HTML
    const pacoteDoFront = req.body; 

    // 2. Aqui a mágica de segurança acontece: A senha e a URL ficam escondidas no servidor!
    const urlTeamDesk = "https://www.teamdesk.net/secure/api/v2/97338/Pesquisa%20de%20Satisfa%C3%A7%C3%A3o/create.json";
    const tokenAutenticacao = "6887A46FB8CB4B8C9A3D3B881276D143";

    try {
        // 3. O Back-end despacha para o TeamDesk
        const respostaTeamDesk = await fetch(urlTeamDesk, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": "Bearer " + tokenAutenticacao // Carimbamos o crachá aqui!
            },
            body: JSON.stringify(pacoteDoFront) 
        });

        const dadosTeamDesk = await respostaTeamDesk.json();

        // 4. Devolvemos a resposta (sucesso ou erro) de volta para a tela do cliente
        if (respostaTeamDesk.ok) {
            res.status(200).json({ sucesso: true, dados: dadosTeamDesk });
        } else {
            res.status(400).json({ sucesso: false, erro: dadosTeamDesk });
        }

    } catch (erro) {
        console.error("Erro interno:", erro);
        res.status(500).json({ sucesso: false, mensagem: "Erro no servidor da AZA" });
    }
});

// O process.env.PORT pega a porta automática da nuvem, ou usa a 3000 se estiver no seu PC
const porta = process.env.PORT || 3000;
app.listen(porta, () => {
    console.log(`🚀 Servidor Back-end da AZA rodando na porta ${porta}!`);
});